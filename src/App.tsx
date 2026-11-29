import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Crosshair,
  Download,
  Eye,
  Flame,
  Layers,
  MapPin,
  Radar,
  Shield,
  ShieldAlert,
  Target,
  Terminal,
} from 'lucide-react';
import { VAL_GRID_DATA } from './data/valGridAggregates';
import {
  VAL_MAPS,
  buildAntiStratBrief,
  buildOperatorProfile,
  buildUtilityHotspots,
} from './core/tacticalEngine';
import type { UtilityCategory, ValMapName, ValSide } from './core/types';
import { TacticalMinimapSvg } from './components/TacticalMinimapSvg';

type TabId = 'utility' | 'operator' | 'scouting' | 'pipeline';

function getInitialTab(): TabId {
  if (typeof window === 'undefined') return 'utility';
  const t = new URLSearchParams(window.location.search).get('tab');
  if (t === 'utility' || t === 'operator' || t === 'scouting' || t === 'pipeline') return t;
  return 'utility';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(getInitialTab);

  // Team & Map selection (default: Cloud9 vs Sentinels on Haven)
  const [ourTeamName, setOurTeamName] = useState<string>('Cloud9');
  const [oppTeamName, setOppTeamName] = useState<string>('Sentinels');
  const [selectedMap, setSelectedMap] = useState<ValMapName>('Haven');

  // Utility Heatmap filters
  const [utilCategory, setUtilCategory] = useState<UtilityCategory | 'All'>('All');
  const [sideFilter, setSideFilter] = useState<ValSide | 'All'>('All');
  const [showCastProjection, setShowCastProjection] = useState<boolean>(true);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | undefined>(undefined);

  const teams = VAL_GRID_DATA.teams;
  const ourTeam = useMemo(() => teams.find((t) => t.name === ourTeamName) ?? teams[0], [ourTeamName, teams]);
  const oppTeam = useMemo(() => teams.find((t) => t.name === oppTeamName) ?? teams[2], [oppTeamName, teams]);

  // Scout the selected opponent on Utility & Operator tabs
  const hotspots = useMemo(
    () =>
      buildUtilityHotspots({
        team: oppTeam,
        map: selectedMap,
        categoryFilter: utilCategory,
        sideFilter,
      }),
    [oppTeam, selectedMap, utilCategory, sideFilter]
  );

  const opProfile = useMemo(() => buildOperatorProfile(oppTeam, selectedMap), [oppTeam, selectedMap]);
  const antiStrat = useMemo(() => buildAntiStratBrief(ourTeam, oppTeam, selectedMap), [ourTeam, oppTeam, selectedMap]);

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tab);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const exportAntiStratMd = () => {
    const md = [
      `# SentinelScope Tactical Anti-Strat: ${antiStrat.ourTeam} vs ${antiStrat.opponent} (${antiStrat.map})`,
      `> Official GRID 2025–2026 VALORANT & Game Changers corpus (${VAL_GRID_DATA.corpus.totalValidMaps} valid maps)`,
      '',
      `## Map Pool Edge`,
      antiStrat.mapEdgeNote,
      '',
      `## Sentinel Utility Exploit`,
      antiStrat.sentinelExploit,
      '',
      `## Operator Neutralization Plan`,
      antiStrat.operatorNeutralizer,
      '',
      `## ${antiStrat.ourTeam} Self-Scouting Warning`,
      antiStrat.selfScoutWarning,
      '',
      `## Action Checklist`,
      ...antiStrat.actionItems.map((a, i) => `${i + 1}. ${a}`),
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sentinelscope-${antiStrat.ourTeam.toLowerCase().replace(/\s+/g, '-')}-vs-${antiStrat.opponent
      .toLowerCase()
      .replace(/\s+/g, '-')}-${selectedMap.toLowerCase()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#08090f] text-slate-100 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#08090f]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-500/50 bg-gradient-to-br from-rose-500/25 to-red-600/10 shadow-lg shadow-rose-500/10">
              <Radar className="h-5 w-5 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white">SentinelScope</h1>
                <span className="rounded-full border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                  VAL &amp; GC · CLOUD9 × JETBRAINS
                </span>
                <span className="hidden rounded-full border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300 sm:inline-block">
                  {VAL_GRID_DATA.corpus.totalValidMaps.toLocaleString()} GRID Maps
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                VALORANT &amp; Game Changers Placeable Utility Heatmap, Operator Profiler &amp; Cloud9 Anti-Strat Engine
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'utility' as TabId, label: 'Utility Heatmap', icon: MapPin },
              { id: 'operator' as TabId, label: 'Operator Profiler', icon: Crosshair },
              { id: 'scouting' as TabId, label: 'C9 & GC Anti-Strats', icon: Shield },
              { id: 'pipeline' as TabId, label: 'GRID Supplement & AI', icon: Terminal },
            ].map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => switchTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-rose-400/70 bg-rose-500/20 text-white shadow-sm shadow-rose-500/20'
                      : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? 'text-rose-300' : 'text-slate-400'}`} />
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        {/* Global Matchup + Map Filter Strip */}
        {activeTab !== 'pipeline' && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                <span className="font-mono text-[11px] font-bold text-sky-300">OUR TEAM:</span>
                <select
                  value={ourTeamName}
                  onChange={(e) => setOurTeamName(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white focus:border-sky-400 focus:outline-none"
                >
                  {teams.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} ({t.circuit} · {t.maps}m)
                    </option>
                  ))}
                </select>
              </div>

              <span className="font-mono text-xs font-bold text-slate-500">SCOUTING</span>

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="font-mono text-[11px] font-bold text-rose-300">OPPONENT:</span>
                <select
                  value={oppTeamName}
                  onChange={(e) => setOppTeamName(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white focus:border-rose-400 focus:outline-none"
                >
                  {teams.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} ({t.circuit} · {t.maps}m)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {VAL_MAPS.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMap(m)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    selectedMap === m
                      ? 'border-rose-400/70 bg-rose-500/20 text-rose-100'
                      : 'border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 1: UTILITY PLACEMENT HEATMAP ================= */}
        {activeTab === 'utility' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left: Interactive Minimap + Filters */}
            <div className="space-y-3 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/75 px-3.5 py-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', 'Placeable Sentinel', 'Recon & Info', 'Smokes & Stall'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setUtilCategory(cat)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                        utilCategory === cat
                          ? 'border-rose-400/60 bg-rose-500/20 text-white'
                          : 'border-slate-700 bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  {(['All', 'Defense', 'Attack'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSideFilter(s)}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-mono font-bold ${
                        sideFilter === s
                          ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                          : 'border-slate-800 bg-slate-950 text-slate-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <TacticalMinimapSvg
                map={selectedMap}
                mode="utility"
                hotspots={hotspots}
                showCastProjection={showCastProjection}
                selectedId={selectedHotspotId}
                onSelect={setSelectedHotspotId}
              />

              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs">
                <span className="text-slate-300">
                  <strong className="text-sky-300">GRID Supplement Physics:</strong> Dashed vector projects player cast{' '}
                  <code className="font-mono text-rose-300">(x,y)</code> along aim <code className="font-mono text-rose-300">view</code> ray.
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-sky-300">
                  <input
                    type="checkbox"
                    checked={showCastProjection}
                    onChange={(e) => setShowCastProjection(e.target.checked)}
                    className="accent-rose-500"
                  />
                  Cast Ray
                </label>
              </div>
            </div>

            {/* Right: Evidence-Backed Sentinel Breakdown + Hotspot Counter Feed */}
            <div className="space-y-4 lg:col-span-6">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Sentinel Anchor</div>
                  <div className="mt-1 text-base font-extrabold text-white">{oppTeam.sentinelAnchor}</div>
                  <div className="text-[10px] text-rose-300">{oppTeam.name} ({oppTeam.maps} maps)</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Top Sentinel</div>
                  <div className="mt-1 font-mono text-base font-extrabold text-rose-300">
                    {oppTeam.sentinelBreakdown[0]?.agent ?? 'Cypher'}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {oppTeam.sentinelBreakdown[0]?.pickRatePct ?? 0}% pick rate (N={oppTeam.sentinelBreakdown[0]?.maps ?? 0})
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{selectedMap} WR</div>
                  <div className="mt-1 font-mono text-base font-extrabold text-emerald-300">
                    {oppTeam.mapPool.find((m) => m.map === selectedMap)?.winRate ?? 0}%
                  </div>
                  <div className="text-[10px] text-slate-400">
                    N={oppTeam.mapPool.find((m) => m.map === selectedMap)?.maps ?? 0} GRID maps
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
                    <Flame className="h-4 w-4" /> Actionable Utility Tendencies &amp; Counter Calls ({hotspots.length})
                  </h2>
                  <span className="font-mono text-[10px] text-slate-400">Placeable Sentinel prioritized</span>
                </div>

                <div className="space-y-2.5">
                  {hotspots.map((h) => (
                    <div
                      key={h.id}
                      onClick={() => setSelectedHotspotId(h.id)}
                      className={`cursor-pointer rounded-xl border p-3 text-xs transition ${
                        selectedHotspotId === h.id
                          ? 'border-rose-400 bg-rose-500/15'
                          : 'border-slate-800 bg-slate-950/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              h.category === 'Placeable Sentinel'
                                ? 'bg-rose-500/20 text-rose-200'
                                : h.category === 'Recon & Info'
                                  ? 'bg-sky-500/20 text-sky-200'
                                  : 'bg-emerald-500/20 text-emerald-200'
                            }`}
                          >
                            {h.agent} · {h.side}
                          </span>
                          <span className="font-bold text-white">{h.zone}</span>
                        </div>
                        <span className="font-mono text-[11px] font-bold text-rose-300">
                          {h.frequencyPct}% across N={h.sampleRounds} rounds
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-slate-400">
                        {h.ability} · {h.phase} · Cast ({h.castX},{h.castY}) → Zone ({h.landX},{h.landY})
                      </div>
                      <div className="mt-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] text-emerald-200">
                        <strong>Anti-Strat Counter:</strong> {h.counterCall}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: OPERATOR TENDENCY & SNIPER PROFILER ================= */}
        {activeTab === 'operator' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <TacticalMinimapSvg map={selectedMap} mode="operator" angles={opProfile.angles} />

              {/* Economy-State Operator Buy Curve */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                <h2 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Activity className="h-4 w-4" /> Defense Economy Shift → Operator Possession Likelihood
                </h2>
                <div className="space-y-2.5">
                  {opProfile.econCurve.map((e) => (
                    <div key={e.econTier} className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-white">
                          {e.econTier} <span className="text-[10px] text-slate-400">({e.minCredits})</span>
                        </span>
                        <span className="text-rose-300">
                          Op Buy: <strong>{e.opBuyPct}%</strong> · Round WR: <strong className="text-emerald-300">{e.roundWinPct}%</strong>
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500"
                          style={{ width: `${e.opBuyPct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {/* Sniper KPI Header */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-rose-500/30 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Primary AWPer</div>
                  <div className="mt-1 text-lg font-extrabold text-white">{opProfile.player}</div>
                  <div className="text-[10px] text-rose-300">{opProfile.team} · {opProfile.circuit}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Op-Agent Pool</div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-sky-300">{opProfile.primaryOpAgent}</div>
                  <div className="text-[10px] text-slate-400">N={opProfile.opMaps} Op-capable GRID maps</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Aggression Index</div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-amber-300">{opProfile.aggressionIndex}/100</div>
                  <div className="text-[10px] text-slate-400">Early peek vs passive hold</div>
                </div>
              </div>

              {/* Time-Windowed Sniper Angles */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
                  <Crosshair className="h-4 w-4" /> Time-Windowed Operator Angles on {selectedMap}
                </h2>
                <div className="space-y-2.5">
                  {opProfile.angles.map((a) => (
                    <div key={a.id} className="rounded-xl border border-slate-800 bg-slate-950/85 p-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-white">{a.zone}</span>
                        <span
                          className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                            a.posture.startsWith('Aggressive')
                              ? 'bg-rose-500/20 text-rose-200'
                              : 'bg-amber-500/20 text-amber-200'
                          }`}
                        >
                          {a.posture}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-slate-300">
                        Usage: <strong className="text-rose-300">{a.usagePct}%</strong> · First-Kill Conv:{' '}
                        <strong className="text-emerald-300">{a.firstKillRatePct}%</strong> · Sample:{' '}
                        <strong className="text-sky-300">N={a.sampleRounds} rounds</strong>
                      </div>
                      <div className="mt-1.5 rounded-lg border border-sky-500/25 bg-sky-500/10 px-2.5 py-1.5 text-[11px] text-sky-200">
                        <strong>Counter-Utility:</strong> {a.counterUtility}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anti-Op Playbook */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                <h2 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldAlert className="h-4 w-4" /> Neutralizing {opProfile.player}&apos;s Operator
                </h2>
                <ul className="space-y-2 text-xs text-slate-200">
                  {opProfile.antiOpPlaybook.map((tip, i) => (
                    <li key={i} className="rounded-xl border border-slate-800 bg-slate-950/80 p-2.5 leading-relaxed">
                      • {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: CLOUD9 & GC ANTI-STRATS + MAP POOL ================= */}
        {activeTab === 'scouting' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-500/15 to-slate-900 p-4">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-300">
                  Cloud9 &amp; Cloud9 GC Tactical Anti-Strat + Self-Scouting Brief · Official GRID Corpus
                </div>
                <h2 className="mt-1 text-lg font-extrabold text-white">
                  {antiStrat.ourTeam} vs {antiStrat.opponent} — {antiStrat.map} Game Plan
                </h2>
              </div>
              <button
                onClick={exportAntiStratMd}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-400"
              >
                <Download className="h-4 w-4" /> Export Anti-Strat (.md)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 text-xs">
                  <h3 className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-rose-300">
                    <Target className="h-4 w-4" /> Sentinel Utility Exploit
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-200">{antiStrat.sentinelExploit}</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 text-xs">
                  <h3 className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-300">
                    <Crosshair className="h-4 w-4" /> Operator Neutralizer
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-200">{antiStrat.operatorNeutralizer}</p>
                </div>
                <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-xs">
                  <h3 className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-sky-300">
                    <Eye className="h-4 w-4" /> {antiStrat.ourTeam} Self-Scouting Alert
                  </h3>
                  <p className="mt-2 leading-relaxed text-sky-100">{antiStrat.selfScoutWarning}</p>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-6">
                {/* Verified Map Pool Matrix */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                    <Layers className="h-4 w-4" /> Official GRID Map Pool Comparison ({ourTeam.name} vs {oppTeam.name})
                  </h3>
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] text-slate-400">
                        <th className="py-1.5">Map</th>
                        <th className="px-2 py-1.5 text-right">{ourTeam.name}</th>
                        <th className="px-2 py-1.5 text-right">{oppTeam.name}</th>
                        <th className="pl-2 py-1.5 text-right">Opp Sentinel</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {VAL_MAPS.map((m) => {
                        const ours = ourTeam.mapPool.find((x) => x.map === m);
                        const theirs = oppTeam.mapPool.find((x) => x.map === m);
                        return (
                          <tr key={m} className={m === selectedMap ? 'bg-rose-500/10' : ''}>
                            <td className="py-1.5 font-bold text-white">{m}</td>
                            <td className="px-2 py-1.5 text-right text-sky-300">
                              {ours?.maps ? `${ours.winRate}% (${ours.maps})` : '—'}
                            </td>
                            <td className="px-2 py-1.5 text-right text-rose-300">
                              {theirs?.maps ? `${theirs.winRate}% (${theirs.maps})` : '—'}
                            </td>
                            <td className="pl-2 py-1.5 text-right text-slate-300">{theirs?.topSentinel ?? 'None'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Roster Agent Pools */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
                  <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    {ourTeam.name} Verified GRID Roster ({ourTeam.maps} maps · {ourTeam.winRate}% WR)
                  </h3>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                    {ourTeam.roster.map((p) => (
                      <div key={p.name} className="rounded-xl border border-slate-800 bg-slate-950/85 p-2.5">
                        <div className="font-mono text-[10px] font-bold text-sky-300">{p.primaryRole}</div>
                        <div className="truncate text-xs font-extrabold text-white">{p.name}</div>
                        <div className="mt-1 space-y-0.5 font-mono text-[10px] text-slate-400">
                          {p.topAgents.slice(0, 3).map((a) => (
                            <div key={a.name} className="flex justify-between">
                              <span className="truncate">{a.name}</span>
                              <span className="text-slate-300">{a.maps}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: GRID SUPPLEMENT JOINER & JETBRAINS AI WORKFLOW ================= */}
        {activeTab === 'pipeline' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-rose-500/30 bg-slate-900/80 p-5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-300">
                  <AlertTriangle className="h-4 w-4" /> Handling GRID Ability-Cast Nuance + JetBrains Air Workflow
                </div>
                <h2 className="mt-2 text-lg font-extrabold text-white">
                  Joining GRID Feeds with 3D Aim-Vector Ability Supplements
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  GRID&apos;s <code className="font-mono text-rose-300">player-used-ability</code> records <em>when</em> an
                  ability fired, while <code className="font-mono text-sky-300">val-ability-supplements/&#123;seriesId&#125;.jsonl.zst</code>{' '}
                  records the caster&apos;s interpolated 3D position and aim direction (<code className="font-mono">view.x, view.y</code>)
                  at cast time — not final placement coordinates. SentinelScope explicitly projects cast rays into tactical map
                  zones while filtering out <code className="font-mono">series-!started-game</code> map rollbacks.
                </p>

                <div className="mt-4 space-y-2.5 text-xs">
                  {[
                    {
                      step: '01 · Zero-Redistribution GRID Architecture',
                      text: 'All scripts read STL_DATA_DIR outside git with strict .gitignore rules — zero .zst, .jsonl, or meta CSV rows ever enter version control.',
                    },
                    {
                      step: '02 · 1,983 Valid VCT & Game Changers Maps Aggregated',
                      text: 'pipeline/build_val_aggregates.py computes verified agent pools and map win rates for Cloud9 (45 maps: OXY, neT, v1c, mitch, Xeppaa), Cloud9 GC (21 maps: yunie, gia, sarie, leelee, marceline), and 8 top VCT/GC rivals.',
                    },
                    {
                      step: '03 · JetBrains Air Workspace + Automated Verification',
                      text: 'Configured .air/workspace.json and .idea/runConfigurations/Verify_SentinelScope.xml for deterministic TypeScript checking, native Node unit tests (tacticalEngine.test.ts), and Vite production bundling.',
                    },
                  ].map((item) => (
                    <div key={item.step} className="rounded-xl border border-slate-800 bg-slate-950/85 p-3">
                      <div className="font-mono text-[11px] font-bold text-rose-300">{item.step}</div>
                      <p className="mt-1 leading-relaxed text-slate-300">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Stream &amp; Join Official GRID VALORANT Feeds
                </h3>
                <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
{`# 1. Clone official GRID starter OUTSIDE repo
git clone --filter=blob:none --sparse \\
  https://github.com/cloud9esports/stl-hackathon-2026-grid-starter.git
cd stl-hackathon-2026-grid-starter
git sparse-checkout set meta val val-ability-supplements

# 2. Rebuild verified VCT & GC aggregates
cd ../sentinel-scope
STL_DATA_DIR=../stl-hackathon-2026-grid-starter \\
  python pipeline/build_val_aggregates.py

# 3. Join val feed + 3D ability supplement on grid_event_id
STL_DATA_DIR=../stl-hackathon-2026-grid-starter \\
  python pipeline/stream_val_telemetry.py --series 2748743

# 4. Run full type-check, unit tests & build
npm run verify`}
                </pre>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-xs text-slate-300">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                  Verified Global Sentinel &amp; Op Meta (1,983 Maps)
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[11px]">
                  {VAL_GRID_DATA.corpus.sentinelMeta.slice(0, 6).map((s) => (
                    <div key={s.agent} className="flex justify-between rounded bg-slate-950 px-2 py-1">
                      <span className="text-rose-200">{s.agent}</span>
                      <span className="text-slate-400">{s.maps}m · {s.winRate}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
