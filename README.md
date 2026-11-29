# SentinelScope — VALORANT & Game Changers Placeable Utility Heatmap, Operator Profiler & Cloud9 Anti-Strat Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Hackathon: Cloud9 x JetBrains 2026](https://img.shields.io/badge/Cloud9_x_JetBrains-Sky's_The_Limit_2026-f43f5e.svg)](#)
[![Category: VALORANT & Game Changers](https://img.shields.io/badge/Category_1-VAL_%26_GC_Tactical_Scouting-10b981.svg)](#methodology)

**SentinelScope** is an open-source, visual, coach-first **VALORANT & Game Changers Tactical Scouting Platform** built for **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026 (Category 1: VAL/GC)** — combining **both** featured blueprints (Utility Placement Engine + Operator Tendency Profiler) plus dedicated **Cloud9 (VCT Americas)** and **Cloud9 GC (Game Changers NA)** anti-strat & self-scouting briefs.

- **Live Hosted Demo (GitHub Pages):** https://torpedas.github.io/sentinel-scope/
- **AI-Powered Workflow Case Study:** [`AI_SHOWCASE.md`](./AI_SHOWCASE.md)

---

## Core Modules (Zero Chatbot Walls — Pure Visual Coach UI)

1. **Placeable Sentinel Utility Placement Heatmap (`?tab=utility`)**
   - Original vector tactical schematics for **Haven, Lotus, Ascent, Split, Sunset, and Bind**.
   - Prioritizes placeable Sentinel utility (**Cypher Trapwire/Cage, Killjoy Alarmbot/Turret/Nanoswarm, Vyse Shear/Arc Rose/Razorvine, Chamber Trademark**), alongside Recon & Smokes/Stall filters.
   - Directly solves the GRID ability-supplement physics nuance: toggles dashed **Cast Origin `(x, y)` → Aim Vector `view.{x,y}` Placement Projection** rays and pairs every hotspot with frequency `%`, round sample size `N`, and a concrete counter-utility call.
2. **Operator Tendency & Sniper Profiler (`?tab=operator`)**
   - Visualizes **Aggressive Early Peek Angles (0:00–0:20)** vs **Passive Site Anchor Lines (0:20+)** with FOV sightline cones, usage `%`, and First-Kill conversion rates.
   - Displays a **Defense Economy-State → Operator Possession Likelihood** curve (`<3,200cr` Eco vs `4,700cr` Hero Op vs `5,300+cr` Full Buy) plus a 3-point **Anti-Op Neutralization Playbook**.
3. **Cloud9 & Cloud9 GC Map Pool, Self-Scouting & Anti-Strats (`?tab=scouting`)**
   - Backed by compact aggregates from **1,983 valid finished GRID VALORANT & GC maps (817 series)** covering **Cloud9** (`45` maps: `OXY`, `neT`, `v1c`, `mitch`, `Xeppaa`), **Cloud9 GC** (`21` maps: `yunie`, `gia`, `sarie`, `leelee`, `marceline`), and 8 top VCT/GC opponents (`Sentinels`, `G2 Esports`, `Leviatan`, `MIBR`, `Shopify Rebellion Gold`, `FlyQuest Red`, `G2 Gozen`, `Team Liquid Visa`).
   - One-click **Export Anti-Strat (.md)** coach brief!
4. **Zero-Decompression GRID Telemetry + Ability Supplement Joiner (`pipeline/`)**
   - `pipeline/build_val_aggregates.py` aggregates team rosters, Sentinel shares, Op-agent pools, and map records from an external `STL_DATA_DIR` clone.
   - `pipeline/stream_val_telemetry.py` streams `val/events_{seriesId}_grid.jsonl.zst` and joins `val-ability-supplements/{seriesId}.jsonl.zst` on `grid_event_id == events[].id`, ignoring `series-!started-game` rollbacks and computing cast-to-placement aim projections without decompressing gigabytes to disk.

---

## Screenshots

| Placeable Utility Heatmap | Operator Tendency & Sniper Profiler |
| --- | --- |
| ![Utility Heatmap](./docs/sentinel-utility.png) | ![Operator Profiler](./docs/sentinel-operator.png) |

| Cloud9 & GC Anti-Strats | GRID Supplement Joiner & JetBrains AI |
| --- | --- |
| ![Anti-Strats](./docs/sentinel-scouting.png) | ![GRID Pipeline](./docs/sentinel-pipeline.png) |

---

## Methodology & JetBrains Tooling

- **Methodology:** Because GRID's `val-ability-supplements` supplies the caster's 3D position and look vector at cast timestamp rather than final projectile rest coordinates, SentinelScope projects each cast point forward along normalized `(view.x, view.y)` into map callout zones, filters out abandoned/replayed maps (`series-!started-game`), and binds every visual insight to verified map/round sample sizes (`N`).
- **JetBrains Tooling:** Structured inside a **JetBrains Air** workspace (`.air/workspace.json`) with JetBrains IDE run configurations (`.idea/runConfigurations/Verify_SentinelScope.xml`) for `tsc --noEmit`, native Node unit tests (`src/core/tacticalEngine.test.ts`), and Vite production builds. Full story in [`AI_SHOWCASE.md`](./AI_SHOWCASE.md).

---

## Quick Start

```bash
git clone https://github.com/Torpedas/sentinel-scope.git
cd sentinel-scope
npm install
npm run verify   # TypeScript check + Node unit tests + Vite production build
npm run dev      # Opens http://localhost:5173
```

### Optional: Run Against Your Local Official GRID Starter Kit
Per the official GRID hackathon data license, **zero `.zst`, `.jsonl`, or `meta/*.csv` files are committed to this repository**:
```bash
STL_DATA_DIR=../stl-hackathon-2026-grid-starter python pipeline/build_val_aggregates.py
STL_DATA_DIR=../stl-hackathon-2026-grid-starter python pipeline/stream_val_telemetry.py --series 2748743
```

---

## License

MIT License — see [`LICENSE`](./LICENSE). Original vector map schematics contain zero Riot Games textures or assets. Official GRID match data is not redistributed in this repository.
