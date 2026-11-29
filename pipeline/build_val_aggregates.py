"""
SentinelScope — Official GRID 2025-2026 VALORANT & Game Changers Aggregate Builder
Reads local clone of `stl-hackathon-2026-grid-starter` via STL_DATA_DIR and computes
compact, license-compliant aggregate summaries (zero raw GRID CSVs or .jsonl.zst
files are stored or redistributed).
"""

from __future__ import annotations
import collections
import csv
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DATA = ROOT.parent / "stl-hackathon-2026-grid-starter"
FALLBACK_DATA = ROOT.parent / "stl-grid-meta"
DATA_DIR = Path(os.environ.get("STL_DATA_DIR", str(DEFAULT_DATA if DEFAULT_DATA.exists() else FALLBACK_DATA)))

AGENT_ROLE: dict[str, str] = {
    # Sentinels
    "cypher": "Sentinel", "killjoy": "Sentinel", "vyse": "Sentinel", "chamber": "Sentinel",
    "deadlock": "Sentinel", "sage": "Sentinel", "veto": "Sentinel",
    # Duelists
    "jett": "Duelist", "raze": "Duelist", "neon": "Duelist", "yoru": "Duelist",
    "waylay": "Duelist", "iso": "Duelist", "reyna": "Duelist", "phoenix": "Duelist",
    # Initiators
    "sova": "Initiator", "fade": "Initiator", "breach": "Initiator", "kayo": "Initiator",
    "kay/o": "Initiator", "skye": "Initiator", "gekko": "Initiator", "tejo": "Initiator",
    # Controllers
    "omen": "Controller", "viper": "Controller", "astra": "Controller", "brimstone": "Controller",
    "clove": "Controller", "harbor": "Controller",
}

OP_CAPABLE = {"jett", "chamber", "waylay", "yoru", "neon", "iso"}
SENTINELS = {"cypher", "killjoy", "vyse", "chamber", "deadlock", "sage", "veto"}

FEATURED_TEAMS = [
    ("Cloud9", "VCT Americas"),
    ("Cloud9 GC", "Game Changers NA"),
    ("Sentinels", "VCT Americas"),
    ("G2 Esports", "VCT Americas"),
    ("Leviatan", "VCT Americas"),
    ("MIBR (1)", "VCT Americas"),
    ("Shopify Rebellion Gold", "Game Changers NA"),
    ("FlyQuest Red", "Game Changers NA"),
    ("G2 Gozen", "Game Changers EMEA"),
    ("Team Liquid Visa", "Game Changers BR"),
]

CORE_MAPS = ["haven", "lotus", "ascent", "split", "sunset", "bind"]


def title_case_agent(raw: str) -> str:
    k = raw.strip().lower()
    if k in ("kayo", "kay/o"):
        return "KAY/O"
    return k.capitalize()


def main() -> None:
    meta_dir = DATA_DIR / "meta"
    if not (meta_dir / "games.csv").exists():
        raise FileNotFoundError(f"Could not find meta/games.csv in {DATA_DIR}. Set STL_DATA_DIR.")

    with open(meta_dir / "games.csv", encoding="utf-8") as f:
        games = [
            g for g in csv.DictReader(f)
            if g["title"] == "val" and g["session_valid"] == "True" and g["finished"] == "True"
        ]

    with open(meta_dir / "rosters.csv", encoding="utf-8") as f:
        rosters = [r for r in csv.DictReader(f) if r["title"] == "val"]

    valid_games = {g["game_id"]: g for g in games}
    total_maps = len(games)
    total_series = len({g["series_id"] for g in games})

    map_counts = collections.Counter()
    sentinel_global = collections.defaultdict(lambda: {"maps": 0, "wins": 0})
    op_agent_global = collections.defaultdict(lambda: {"maps": 0, "wins": 0})

    team_acc = {
        name: {
            "region": region,
            "maps": 0, "wins": 0, "seriesIds": set(),
            "roundsFor": 0, "roundsAgainst": 0,
            "byMap": collections.defaultdict(lambda: {"maps": 0, "wins": 0, "sentinels": collections.Counter(), "opAgents": collections.Counter()}),
            "players": collections.defaultdict(lambda: {
                "maps": 0, "wins": 0,
                "agents": collections.defaultdict(lambda: {"maps": 0, "wins": 0}),
                "roles": collections.Counter(),
                "sentinelMaps": 0,
                "opMaps": 0,
            }),
            "sentinelCounts": collections.Counter(),
            "opAgentCounts": collections.Counter(),
        }
        for name, region in FEATURED_TEAMS
    }

    for g in games:
        m = g["map"].strip().lower()
        map_counts[m] += 1
        t1 = g["team1_name"].strip()
        t2 = g["team2_name"].strip()
        t1_won = g["winner_team_id"] == g["team1_id"]
        s1 = int(g["team1_score"] or 0)
        s2 = int(g["team2_score"] or 0)

        for tname, won, rf, ra in [(t1, t1_won, s1, s2), (t2, not t1_won, s2, s1)]:
            if tname not in team_acc:
                continue
            acc = team_acc[tname]
            acc["maps"] += 1
            acc["wins"] += int(won)
            acc["seriesIds"].add(g["series_id"])
            acc["roundsFor"] += rf
            acc["roundsAgainst"] += ra
            acc["byMap"][m]["maps"] += 1
            acc["byMap"][m]["wins"] += int(won)

    for r in rosters:
        g = valid_games.get(r["game_id"])
        if not g:
            continue
        agent_key = r["character_name"].strip().lower()
        if not agent_key:
            continue
        agent_disp = title_case_agent(agent_key)
        won = r["team_id"] == g["winner_team_id"]
        role = AGENT_ROLE.get(agent_key, "Flex")
        m = g["map"].strip().lower()

        if agent_key in SENTINELS:
            sentinel_global[agent_disp]["maps"] += 1
            sentinel_global[agent_disp]["wins"] += int(won)
        if agent_key in OP_CAPABLE:
            op_agent_global[agent_disp]["maps"] += 1
            op_agent_global[agent_disp]["wins"] += int(won)

        tname = r["team_name"].strip()
        if tname in team_acc:
            acc = team_acc[tname]
            pname = r["player_name"].strip()
            p = acc["players"][pname]
            p["maps"] += 1
            p["wins"] += int(won)
            p["agents"][agent_disp]["maps"] += 1
            p["agents"][agent_disp]["wins"] += int(won)
            p["roles"][role] += 1
            if agent_key in SENTINELS:
                p["sentinelMaps"] += 1
                acc["sentinelCounts"][agent_disp] += 1
                acc["byMap"][m]["sentinels"][agent_disp] += 1
            if agent_key in OP_CAPABLE:
                p["opMaps"] += 1
                acc["opAgentCounts"][agent_disp] += 1
                acc["byMap"][m]["opAgents"][agent_disp] += 1

    teams_out = []
    for name, region in FEATURED_TEAMS:
        acc = team_acc[name]
        # Top 5 active roster players by maps played
        players_sorted = sorted(acc["players"].items(), key=lambda kv: -kv[1]["maps"])[:5]
        roster_out = []
        for pname, p in players_sorted:
            primary_role = p["roles"].most_common(1)[0][0] if p["roles"] else "Flex"
            top_agents = sorted(
                (
                    {
                        "name": a,
                        "maps": d["maps"],
                        "wins": d["wins"],
                        "winRate": round(d["wins"] / max(1, d["maps"]) * 100, 1),
                    }
                    for a, d in p["agents"].items()
                ),
                key=lambda x: (-x["maps"], -x["winRate"]),
            )[:5]
            roster_out.append({
                "name": pname,
                "primaryRole": primary_role,
                "maps": p["maps"],
                "winRate": round(p["wins"] / max(1, p["maps"]) * 100, 1),
                "sentinelMaps": p["sentinelMaps"],
                "opMaps": p["opMaps"],
                "topAgents": top_agents,
            })

        # Identify primary Sentinel anchor & primary Operator/Duelist star
        sentinel_anchor = max(roster_out, key=lambda x: x["sentinelMaps"])["name"] if roster_out else "N/A"
        op_star = max(roster_out, key=lambda x: x["opMaps"])["name"] if roster_out else "N/A"

        map_pool = []
        for m in CORE_MAPS:
            md = acc["byMap"][m]
            map_pool.append({
                "map": m.capitalize(),
                "maps": md["maps"],
                "wins": md["wins"],
                "winRate": round(md["wins"] / max(1, md["maps"]) * 100, 1) if md["maps"] else 0.0,
                "topSentinel": md["sentinels"].most_common(1)[0][0] if md["sentinels"] else "None",
                "topSentinelCount": md["sentinels"].most_common(1)[0][1] if md["sentinels"] else 0,
                "topOpAgent": md["opAgents"].most_common(1)[0][0] if md["opAgents"] else "None",
                "topOpCount": md["opAgents"].most_common(1)[0][1] if md["opAgents"] else 0,
            })

        teams_out.append({
            "name": name,
            "region": region,
            "circuit": "Game Changers" if "Game Changers" in region else "VCT Americas",
            "maps": acc["maps"],
            "wins": acc["wins"],
            "winRate": round(acc["wins"] / max(1, acc["maps"]) * 100, 1),
            "seriesCount": len(acc["seriesIds"]),
            "roundDiffPerMap": round((acc["roundsFor"] - acc["roundsAgainst"]) / max(1, acc["maps"]), 2),
            "sentinelAnchor": sentinel_anchor,
            "operatorStar": op_star,
            "sentinelBreakdown": [
                {"agent": a, "maps": cnt, "pickRatePct": round(cnt / max(1, acc["maps"]) * 100, 1)}
                for a, cnt in acc["sentinelCounts"].most_common(6)
            ],
            "opAgentBreakdown": [
                {"agent": a, "maps": cnt, "pickRatePct": round(cnt / max(1, acc["maps"]) * 100, 1)}
                for a, cnt in acc["opAgentCounts"].most_common(5)
            ],
            "mapPool": map_pool,
            "roster": roster_out,
        })

    payload = {
        "corpus": {
            "totalValidMaps": total_maps,
            "totalSeries": total_series,
            "seasons": "2025–2026 (VCT Americas, Masters Toronto & Global Game Changers)",
            "topMaps": [{"map": m.capitalize(), "maps": map_counts[m]} for m in CORE_MAPS],
            "sentinelMeta": [
                {
                    "agent": a,
                    "maps": d["maps"],
                    "winRate": round(d["wins"] / max(1, d["maps"]) * 100, 1),
                }
                for a, d in sorted(sentinel_global.items(), key=lambda kv: -kv[1]["maps"])
            ],
            "opAgentMeta": [
                {
                    "agent": a,
                    "maps": d["maps"],
                    "winRate": round(d["wins"] / max(1, d["maps"]) * 100, 1),
                }
                for a, d in sorted(op_agent_global.items(), key=lambda kv: -kv[1]["maps"])
            ],
        },
        "teams": teams_out,
    }

    out_path = ROOT / "src" / "data" / "valGridAggregates.ts"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    ts_code = (
        "// Auto-generated compact statistical aggregates computed from official GRID 2025-2026 VALORANT & GC corpus.\n"
        "// Zero raw GRID CSVs or .jsonl.zst feeds are stored or redistributed.\n"
        "import type { ValGridDataset } from '../core/types';\n\n"
        f"export const VAL_GRID_DATA: ValGridDataset = {json.dumps(payload, indent=2)};\n"
    )
    out_path.write_text(ts_code, encoding="utf-8")
    print(f"Wrote {out_path} ({len(teams_out)} VCT/GC teams from {total_maps} valid GRID maps).")


if __name__ == "__main__":
    main()
