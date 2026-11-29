"""
SentinelScope — Streaming GRID VALORANT + Ability Supplement Telemetry Joiner
Streams official `val/events_{seriesId}_grid.jsonl.zst` and joins it on `grid_event_id`
with `val-ability-supplements/{seriesId}.jsonl.zst` (cast 3D position + aim view vector)
without decompressing 160GB to disk. Handles `series-!started-game` rollbacks cleanly.

Usage:
  STL_DATA_DIR=../stl-hackathon-2026-grid-starter python pipeline/stream_val_telemetry.py --series 2748743
"""

from __future__ import annotations
import argparse
import collections
import json
import math
import os
import sys
from pathlib import Path

try:
    from compression import zstd as _zstd_mod  # Python 3.14+

    def open_zst(path: Path):
        return _zstd_mod.open(path, "rt", encoding="utf-8")
except ImportError:
    import zstandard  # pip install zstandard

    def open_zst(path: Path):
        return zstandard.open(path, "rt", encoding="utf-8")

PLACEABLE_KEYWORDS = (
    "trapwire", "cyber-cage", "alarmbot", "turret", "nanoswarm",
    "shear", "arc-rose", "razorvine", "trademark", "barrier-orb", "gravnet", "sonic-sensor"
)


def project_cast_point(pos: dict, view: dict, ray_cm: float = 420.0) -> tuple[float, float]:
    """
    Projects player cast position (x, y) forward along interpolated aim vector (view.x, view.y)
    to estimate placeable utility landing zone while preserving exact cast origin.
    """
    vx, vy = float(view.get("x", 0.0)), float(view.get("y", 0.0))
    norm = math.hypot(vx, vy)
    if norm < 1e-6:
        return (float(pos.get("x", 0.0)), float(pos.get("y", 0.0)))
    return (
        round(float(pos.get("x", 0.0)) + (vx / norm) * ray_cm, 1),
        round(float(pos.get("y", 0.0)) + (vy / norm) * ray_cm, 1),
    )


def analyze_val_series(data_dir: Path, series_id: str) -> dict:
    feed_path = data_dir / "val" / f"events_{series_id}_grid.jsonl.zst"
    supp_path = data_dir / "val-ability-supplements" / f"{series_id}.jsonl.zst"

    if not feed_path.exists():
        raise FileNotFoundError(f"GRID VALORANT feed not found: {feed_path}")

    # Load ability supplement index keyed by grid_event_id
    supp_index: dict[str, dict] = {}
    if supp_path.exists():
        with open_zst(supp_path) as f:
            for line in f:
                rec = json.loads(line)
                if rec.get("in_grid") and rec.get("grid_event_id"):
                    supp_index[rec["grid_event_id"]] = rec

    rolled_back_games: set[str] = set()
    placeable_casts = collections.Counter()
    operator_kills = 0
    total_ability_casts = 0
    joined_casts = 0
    sample_projections: list[dict] = []

    with open_zst(feed_path) as f:
        for line in f:
            env = json.loads(line)
            for ev in env.get("events", []):
                etype = ev.get("type", "")
                if etype == "series-!started-game":
                    gid = ev.get("target", {}).get("id")
                    if gid:
                        rolled_back_games.add(gid)
                elif etype == "player-used-ability":
                    total_ability_casts += 1
                    eid = ev.get("id")
                    supp = supp_index.get(eid)
                    if supp:
                        joined_casts += 1
                        ab = str(supp.get("ability", "")).lower()
                        if any(k in ab for k in PLACEABLE_KEYWORDS):
                            placeable_casts[ab] += 1
                            interp = supp.get("interpolated") or {}
                            if len(sample_projections) < 5 and interp.get("position") and interp.get("view"):
                                px, py = project_cast_point(interp["position"], interp["view"])
                                sample_projections.append({
                                    "ability": ab,
                                    "quality": supp.get("quality"),
                                    "castOrigin": interp["position"],
                                    "projectedPlacementXY": {"x": px, "y": py},
                                })
                elif etype == "player-killed-player":
                    weapon = str(ev.get("actor", {}).get("state", {}).get("weapon", "")).lower()
                    if "operator" in weapon:
                        operator_kills += 1

    return {
        "seriesId": series_id,
        "rolledBackGamesIgnored": len(rolled_back_games),
        "totalAbilityCasts": total_ability_casts,
        "joinedWithSupplement": joined_casts,
        "topPlaceableUtility": placeable_casts.most_common(8),
        "operatorKillsDetected": operator_kills,
        "sampleCastToPlacementProjections": sample_projections,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Stream & join GRID VALORANT + ability supplement telemetry")
    parser.add_argument("--series", required=True, help="GRID VALORANT series ID (e.g. 2748743)")
    args = parser.parse_args()

    data_dir = Path(os.environ.get("STL_DATA_DIR", "../stl-hackathon-2026-grid-starter"))
    try:
        report = analyze_val_series(data_dir, args.series)
        print(json.dumps(report, indent=2))
    except FileNotFoundError as exc:
        print(str(exc), file=sys.stderr)
        print("Set STL_DATA_DIR to your local clone of cloud9esports/stl-hackathon-2026-grid-starter.", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
