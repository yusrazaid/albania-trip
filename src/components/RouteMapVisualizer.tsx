import React, { useState } from 'react';
import {
  ExternalLink,
  Mountain,
  Clock,
  Sun,
  ShieldCheck,
  Compass,
  Navigation,
} from 'lucide-react';
import { EXPEDITION_META, WAYPOINTS } from '../data/expeditionData';

export const RouteMapVisualizer: React.FC = () => {
  const [activeWaypointId, setActiveWaypointId] = useState<string>(WAYPOINTS[0].id);

  const activeWp = WAYPOINTS.find((w) => w.id === activeWaypointId) || WAYPOINTS[0];

  // Dynamically compute aligned SVG coordinates from WAYPOINTS so stops and curve always match
  const svgWidth = 900;
  const svgHeight = 135;
  const chartTop = 20;
  const chartBottom = 115;
  const maxElev = 1100;

  const points = WAYPOINTS.map((wp, idx) => {
    const x = ((idx + 0.5) / WAYPOINTS.length) * svgWidth;
    const clamped = Math.min(maxElev, Math.max(0, wp.elevationMeters));
    const y = chartBottom - (clamped / maxElev) * (chartBottom - chartTop);
    return { x, y, wp };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${svgHeight - 10} L ${points[0].x.toFixed(1)} ${svgHeight - 10} Z`;

  return (
    <div
      className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden"
      id="route-visualizer"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-white tracking-tight">
                ~{EXPEDITION_META.totalKm} km Confirmed Hotel Circuit & Elevation
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                Daylight & Paved Route Audited
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{EXPEDITION_META.circuitOverview}</p>
          </div>
        </div>

        <a
          href={EXPEDITION_META.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors self-start sm:self-auto shrink-0"
        >
          <span>Full Loop in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Daylight & Safety Pill Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <Sun className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              Early Dec Daylight Window
            </span>
            <span className="text-xs font-bold text-white">06:48 Sunrise • 16:11 Sunset</span>
          </div>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
            <Mountain className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              Highest Summit Point
            </span>
            <span className="text-xs font-bold text-sky-300">
              Llogara Pass (1,043m • Day 3 AM)
            </span>
          </div>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-slate-400 block">
              GPS Safety Guardrail
            </span>
            <span className="text-xs font-bold text-emerald-400">
              Berat ➔ Bënja via Këlcyrë (No SH74)
            </span>
          </div>
        </div>
      </div>

      {/* Elevation Curve SVG & Aligned Waypoint Strip */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-5 relative overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between min-w-[680px]">
          <span>Interactive Elevation Profile (Sea Level ➔ 1,043m Llogara Summit)</span>
          <span className="text-slate-500 font-normal normal-case">
            Tap any stop to inspect route & safety notes • Scroll sideways on phone →
          </span>
        </div>

        <div className="min-w-[680px] relative pt-2">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-36 overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="elevationGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid lines */}
            <line
              x1="0"
              y1="29"
              x2={svgWidth}
              y2="29"
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 4"
            />
            <text x="6" y="25" fill="#64748b" fontSize="10">
              1,000m
            </text>

            <line
              x1="0"
              y1="72"
              x2={svgWidth}
              y2="72"
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="4 4"
            />
            <text x="6" y="68" fill="#64748b" fontSize="10">
              500m
            </text>

            <line
              x1="0"
              y1={chartBottom}
              x2={svgWidth}
              y2={chartBottom}
              stroke="rgba(255,255,255,0.08)"
            />
            <text x="6" y={chartBottom - 4} fill="#64748b" fontSize="10">
              0m
            </text>

            {/* Area & Line */}
            <path d={areaPath} fill="url(#elevationGrad)" />
            <path d={linePath} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Stop markers on curve */}
            {points.map(({ x, y, wp }) => {
              const isSelected = wp.id === activeWaypointId;
              const isPeak = wp.elevationMeters >= 900;
              return (
                <g
                  key={wp.id}
                  onClick={() => setActiveWaypointId(wp.id)}
                  className="cursor-pointer"
                >
                  <line
                    x1={x}
                    y1={y}
                    x2={x}
                    y2={svgHeight - 6}
                    stroke={isSelected ? 'rgba(56, 189, 248, 0.45)' : 'rgba(255,255,255,0.05)'}
                    strokeDasharray="2 3"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 6.5 : isPeak ? 5.5 : 4.5}
                    fill={isSelected ? '#38bdf8' : isPeak ? '#ef4444' : '#0f172a'}
                    stroke={isSelected ? '#ffffff' : isPeak ? '#ffffff' : '#38bdf8'}
                    strokeWidth="2"
                  />
                  {isPeak && (
                    <g>
                      <rect
                        x={x - 36}
                        y={Math.max(0, y - 22)}
                        width="72"
                        height="16"
                        rx="4"
                        fill="#ef4444"
                      />
                      <text
                        x={x}
                        y={Math.max(11, y - 11)}
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        1,043m Peak
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Aligned Interactive Stop Buttons matching the exact SVG columns */}
          <div
            className="grid pt-2"
            style={{ gridTemplateColumns: `repeat(${WAYPOINTS.length}, minmax(0, 1fr))` }}
          >
            {WAYPOINTS.map((wp) => {
              const isSelected = wp.id === activeWaypointId;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setActiveWaypointId(wp.id)}
                  className={`flex flex-col items-center px-1 py-1.5 rounded-lg group transition-all ${
                    isSelected
                      ? 'bg-sky-500/10 ring-1 ring-sky-500/40'
                      : 'opacity-75 hover:opacity-100 hover:bg-slate-900/60'
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold leading-tight text-center ${
                      isSelected ? 'text-sky-300' : 'text-slate-300'
                    }`}
                  >
                    {wp.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 mt-0.5">
                    Day {wp.day} • {wp.elevation}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Waypoint Details Card */}
      <div className="mt-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-start justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Day {activeWp.day} • {activeWp.time}
            </span>
            <span className="text-xs text-slate-400">
              Elevation: <strong className="text-slate-200">{activeWp.elevation}</strong>
            </span>
            {activeWp.driveTimeFromPrev && (
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" />
                {activeWp.driveTimeFromPrev}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h4 className="text-base font-bold text-white flex items-center gap-2 flex-wrap">
              <span>{activeWp.name}</span>
              {activeWp.albanianName && (
                <span className="text-xs font-normal text-slate-400 italic">
                  ({activeWp.albanianName})
                </span>
              )}
            </h4>

            {activeWp.googleMapsUrl && (
              <a
                href={activeWp.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 transition-colors"
              >
                <Navigation className="w-3 h-3" />
                <span>Navigate Stop</span>
              </a>
            )}
          </div>

          <ul className="space-y-1 pt-1">
            {activeWp.highlights.map((hl, idx) => (
              <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                <span className="text-sky-400 shrink-0">•</span>
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl sm:max-w-xs shrink-0 w-full sm:w-auto">
          <span className="text-[10px] uppercase font-bold text-sky-400 block mb-1">
            Operational & Safety Note
          </span>
          <p className="text-xs text-slate-300 leading-relaxed">{activeWp.tips}</p>
        </div>
      </div>
    </div>
  );
};
