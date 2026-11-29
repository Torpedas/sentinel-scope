import React from 'react';
import type { OperatorAngle, UtilityHotspot, ValMapName } from '../core/types';

interface Props {
  map: ValMapName;
  mode: 'utility' | 'operator';
  hotspots?: UtilityHotspot[];
  angles?: OperatorAngle[];
  showCastProjection?: boolean;
  selectedId?: string;
  onSelect?: (id: string) => void;
}

interface SiteBox {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const MAP_SCHEMATICS: Record<ValMapName, { sites: SiteBox[]; lanes: [number, number, number, number][] }> = {
  Haven: {
    sites: [
      { label: 'A SITE', x: 10, y: 20, w: 20, h: 24 },
      { label: 'B SITE', x: 42, y: 22, w: 16, h: 20 },
      { label: 'C SITE', x: 70, y: 20, w: 20, h: 24 },
      { label: 'GARAGE', x: 59, y: 38, w: 10, h: 16 },
    ],
    lanes: [[20, 44, 20, 82], [50, 42, 50, 82], [80, 44, 80, 82], [20, 62, 80, 62], [30, 30, 70, 30]],
  },
  Lotus: {
    sites: [
      { label: 'A SITE', x: 10, y: 20, w: 20, h: 24 },
      { label: 'B SITE', x: 42, y: 24, w: 16, h: 18 },
      { label: 'C SITE', x: 70, y: 20, w: 20, h: 24 },
      { label: 'ROTATE DOORS', x: 32, y: 40, w: 36, h: 8 },
    ],
    lanes: [[20, 44, 20, 82], [50, 42, 50, 80], [80, 44, 80, 82], [20, 66, 80, 66], [30, 28, 70, 28]],
  },
  Ascent: {
    sites: [
      { label: 'A SITE', x: 12, y: 18, w: 22, h: 24 },
      { label: 'MID COURTYARD', x: 40, y: 34, w: 20, h: 26 },
      { label: 'B SITE', x: 68, y: 18, w: 22, h: 26 },
    ],
    lanes: [[22, 42, 22, 82], [50, 24, 50, 82], [78, 44, 78, 82], [22, 64, 78, 64], [34, 26, 68, 26]],
  },
  Split: {
    sites: [
      { label: 'A SITE', x: 12, y: 18, w: 22, h: 24 },
      { label: 'MID MAIL/VENT', x: 40, y: 30, w: 20, h: 24 },
      { label: 'B SITE', x: 68, y: 18, w: 22, h: 24 },
    ],
    lanes: [[22, 42, 22, 82], [50, 54, 50, 82], [78, 42, 78, 82], [34, 38, 68, 38], [22, 68, 78, 68]],
  },
  Sunset: {
    sites: [
      { label: 'A SITE', x: 12, y: 20, w: 22, h: 24 },
      { label: 'MID TILES', x: 40, y: 34, w: 20, h: 26 },
      { label: 'B SITE', x: 68, y: 20, w: 22, h: 24 },
    ],
    lanes: [[22, 44, 22, 82], [50, 22, 50, 82], [78, 44, 78, 82], [22, 66, 78, 66], [34, 28, 68, 28]],
  },
  Bind: {
    sites: [
      { label: 'A SITE', x: 12, y: 18, w: 24, h: 26 },
      { label: 'TELEPORTERS', x: 42, y: 38, w: 16, h: 18 },
      { label: 'B SITE', x: 66, y: 18, w: 24, h: 26 },
    ],
    lanes: [[24, 44, 24, 82], [78, 44, 78, 82], [24, 68, 78, 68], [36, 30, 66, 30]],
  },
};

export const TacticalMinimapSvg: React.FC<Props> = ({
  map,
  mode,
  hotspots = [],
  angles = [],
  showCastProjection = true,
  selectedId,
  onSelect,
}) => {
  const layout = MAP_SCHEMATICS[map];
  const S = 520;
  const px = (v: number) => (v / 100) * S;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0b0e18] p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-mono font-bold uppercase tracking-wider text-rose-300">
          {map.toUpperCase()} TACTICAL GRID · {mode === 'utility' ? 'PLACEABLE UTILITY HEATMAP' : 'OPERATOR SIGHTLINE CONES'}
        </span>
        <div className="flex items-center gap-3 text-[10px] text-slate-400">
          {mode === 'utility' ? (
            <>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> Sentinel</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-400" /> Recon</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Smoke/Stall</span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> Aggressive Early Peek</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" /> Passive Site Anchor</span>
            </>
          )}
        </div>
      </div>

      <svg viewBox={`0 0 ${S} ${S * 0.78}`} className="w-full rounded-xl border border-slate-800/80 bg-[#060810]">
        <defs>
          <radialGradient id="heatSentinel" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heatRecon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heatSmoke" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Coordinate Grid */}
        {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((g) => (
          <g key={g}>
            <line x1={px(g)} y1={0} x2={px(g)} y2={S * 0.78} stroke="#111827" strokeWidth={1} />
            <line x1={0} y1={px(g * 0.78)} x2={S} y2={px(g * 0.78)} stroke="#111827" strokeWidth={1} />
          </g>
        ))}

        {/* Spawn Labels */}
        <text x={S / 2} y={20} textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="700" opacity={0.75}>
          DEFENDER SPAWN
        </text>
        <text x={S / 2} y={S * 0.78 - 10} textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="700" opacity={0.75}>
          ATTACKER SPAWN
        </text>

        {/* Map Lanes */}
        {layout.lanes.map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={px(x1)}
            y1={px(y1 * 0.78)}
            x2={px(x2)}
            y2={px(y2 * 0.78)}
            stroke="#1e293b"
            strokeWidth={10}
            strokeLinecap="round"
          />
        ))}

        {/* Site Polygons */}
        {layout.sites.map((site) => (
          <g key={site.label}>
            <rect
              x={px(site.x)}
              y={px(site.y * 0.78)}
              width={px(site.w)}
              height={px(site.h * 0.78)}
              rx={8}
              fill="#0f172a"
              stroke="#334155"
              strokeWidth={1.6}
            />
            <text
              x={px(site.x + site.w / 2)}
              y={px((site.y + site.h / 2) * 0.78) + 4}
              textAnchor="middle"
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="700"
            >
              {site.label}
            </text>
          </g>
        ))}

        {/* Mode 1: Utility Placement Heatmaps + Cast-to-Landing Projection */}
        {mode === 'utility' &&
          hotspots.map((h) => {
            const cx = px(h.castX);
            const cy = px(h.castY * 0.78);
            const lx = px(h.landX);
            const ly = px(h.landY * 0.78);
            const isSel = selectedId === h.id;
            const color =
              h.category === 'Placeable Sentinel'
                ? '#f43f5e'
                : h.category === 'Recon & Info'
                  ? '#38bdf8'
                  : '#10b981';
            const grad =
              h.category === 'Placeable Sentinel'
                ? 'url(#heatSentinel)'
                : h.category === 'Recon & Info'
                  ? 'url(#heatRecon)'
                  : 'url(#heatSmoke)';
            const radius = 22 + (h.frequencyPct / 100) * 24;

            return (
              <g
                key={h.id}
                onClick={() => onSelect?.(h.id)}
                className="cursor-pointer"
              >
                <circle cx={lx} cy={ly} r={radius} fill={grad} />
                {showCastProjection && (
                  <>
                    <circle cx={cx} cy={cy} r={4} fill="#cbd5e1" stroke="#060810" strokeWidth={1.5} />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={lx}
                      y2={ly}
                      stroke={color}
                      strokeWidth={1.8}
                      strokeDasharray="4 3"
                    />
                  </>
                )}
                <circle
                  cx={lx}
                  cy={ly}
                  r={isSel ? 9 : 7}
                  fill={color}
                  stroke={isSel ? '#ffffff' : '#060810'}
                  strokeWidth={2}
                />
                <text
                  x={lx}
                  y={ly - 12}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {h.agent} · {h.frequencyPct}%
                </text>
              </g>
            );
          })}

        {/* Mode 2: Operator Sightline Cones */}
        {mode === 'operator' &&
          angles.map((a) => {
            const ox = px(a.originX);
            const oy = px(a.originY * 0.78);
            const ax = px(a.aimX);
            const ay = px(a.aimY * 0.78);
            const isAgg = a.posture.startsWith('Aggressive');
            const color = isAgg ? '#f43f5e' : '#f59e0b';
            // Build narrow sniper FOV cone polygon
            const dx = ax - ox;
            const dy = ay - oy;
            const len = Math.max(1, Math.hypot(dx, dy));
            const nx = (-dy / len) * 22;
            const ny = (dx / len) * 22;
            const poly = `${ox},${oy} ${ax + nx},${ay + ny} ${ax - nx},${ay - ny}`;

            return (
              <g key={a.id} onClick={() => onSelect?.(a.id)} className="cursor-pointer">
                <polygon points={poly} fill={color} fillOpacity={0.22} stroke={color} strokeOpacity={0.5} strokeWidth={1} />
                <line x1={ox} y1={oy} x2={ax} y2={ay} stroke={color} strokeWidth={2.2} strokeDasharray="5 3" />
                <circle cx={ox} cy={oy} r={7} fill={color} stroke="#060810" strokeWidth={2} />
                <text
                  x={(ox + ax) / 2}
                  y={(oy + ay) / 2 - 8}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {a.usagePct}% ({a.firstKillRatePct}% FK)
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
};
