# AI-Powered Workflow Story: Building SentinelScope with JetBrains Air

> **Bonus Prize Submission:** Best AI-Powered Workflow Story — Cloud9 × JetBrains: Sky's The Limit Hackathon 2026  
> **Project:** [SentinelScope](https://torpedas.github.io/sentinel-scope/) (`https://github.com/Torpedas/sentinel-scope`)  
> **JetBrains Tooling:** **JetBrains Air (`.air/workspace.json`)** + JetBrains IDE project & run configurations (`.idea/`)

---

## Engineering Challenge

Scouting VALORANT & Game Changers matches from official GRID telemetry introduces three unique hurdles:
1. **Cast vs. Landing Coordinate Nuance:** `val-ability-supplements/{seriesId}.jsonl.zst` captures caster 3D position and aim vector at cast time rather than final trap/smoke rest coordinates.
2. **Rollback & Multi-Session Edge Cases:** Official GRID feeds contain `series-!started-game` map rollbacks and `session_valid == False` fragments that silently corrupt naive counters.
3. **Zero-Redistribution Compliance:** Raw `.zst`, `.jsonl`, and `meta/*.csv` files must stay strictly outside git.

## How JetBrains Air Accelerated Delivery

1. **Contract-First Streaming Pipeline (`pipeline/stream_val_telemetry.py`):** Designed the `grid_event_id` join between `val/events_*_grid.jsonl.zst` and `val-ability-supplements/*.jsonl.zst` with explicit `series-!started-game` tracking and 2D aim-ray projection (`project_cast_point`).
2. **Verified VCT & Game Changers Aggregates (`pipeline/build_val_aggregates.py`):** Filtered all **1,983 valid finished maps** across 817 series, extracting exact rosters for **Cloud9 (45 maps: OXY, neT, v1c, mitch, Xeppaa)** and **Cloud9 GC (21 maps: yunie, gia, sarie, leelee, marceline)**.
3. **Original Coach-First Vector Minimap Engine (`TacticalMinimapSvg.tsx`):** Rendered radial utility heatmaps, dashed cast-to-placement projection rays, and sniper FOV sightline cones across 6 competitive maps with zero Riot textures or chatbot clutter.
4. **Automated Verification Gates (`.idea/runConfigurations/Verify_SentinelScope.xml`):** Every iteration verified via `tsc --noEmit`, native Node unit tests (`tacticalEngine.test.ts`), Vite production build, headless Chrome `1440×900` visual inspection, and a strict zero-leak `git diff --cached` check.
