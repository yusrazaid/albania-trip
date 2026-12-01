import React, { useState, useEffect } from 'react';
import {
  X,
  Navigation,
  ExternalLink,
  Clock,
  Mountain,
  Sun,
  Car,
  ShieldAlert,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { EXPEDITION_META, WAYPOINTS } from '../data/expeditionData';
import { Waypoint } from '../types';

interface RouteExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RouteExplorer: React.FC<RouteExplorerProps> = ({ isOpen, onClose }) => {
  const [selectedDay, setSelectedDay] = useState<number | 'all'>('all');
  const [activeWaypoint, setActiveWaypoint] = useState<Waypoint | null>(WAYPOINTS[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredWaypoints =
    selectedDay === 'all' ? WAYPOINTS : WAYPOINTS.filter((w) => w.day === selectedDay);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="route-explorer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="route-explorer-title" className="text-base sm:text-lg font-bold text-white">
                  Confirmed Albania Circuit Explorer
                </h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ~{EXPEDITION_META.totalKm} km Loop
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Berat (N1) ➔ Bënja & Tepelenë ➔ Vlorë (N2) ➔ Llogara Pass ➔ Tirana (N3) ➔ Krujë
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={EXPEDITION_META.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <span className="hidden sm:inline">Full Route in Maps</span>
              <span className="sm:hidden">Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close route explorer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Daylight Advisory Banner */}
        <div className="px-4 sm:px-5 py-2.5 bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-transparent border-b border-amber-500/20 flex items-center justify-between gap-2 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Daylight & Nav Note:</strong> Sunrise ~06:48 / Sunset ~16:11. On Day 2 (Berat ➔ Bënja), route strictly via <strong>Këlcyrë</strong> (never unpaved SH74).
            </span>
          </div>
          <span className="font-mono text-[11px] text-amber-400/80 hidden md:inline shrink-0">
            Dec 3–6, 2026
          </span>
        </div>

        {/* Content Layout */}
        <div className="flex-1 overflow-y-auto md:overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Waypoints List & Day Filter */}
          <div className="md:col-span-6 lg:col-span-5 border-b md:border-b-0 md:border-r border-slate-800 md:overflow-y-auto p-4 flex flex-col gap-3">
            {/* Day Filter Tabs */}
            <div className="grid grid-cols-5 gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className={`py-2 rounded text-center transition-colors ${
                  selectedDay === 'all'
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All ({WAYPOINTS.length})
              </button>
              {[1, 2, 3, 4].map((dayNum) => (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => setSelectedDay(dayNum)}
                  className={`py-2 rounded text-center transition-colors ${
                    selectedDay === dayNum
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Day {dayNum}
                </button>
              ))}
            </div>

            {/* Waypoint Cards */}
            <div className="flex flex-col gap-2 mt-1">
              {filteredWaypoints.map((wp, idx) => {
                const isSelected = activeWaypoint?.id === wp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setActiveWaypoint(wp)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left flex items-start justify-between w-full ${
                      isSelected
                        ? 'bg-sky-950/50 border-sky-500/80 shadow-md shadow-sky-950/40'
                        : 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-sky-500 text-slate-950'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-100">{wp.name}</h4>
                        {wp.albanianName && (
                          <div className="text-[11px] text-slate-400 italic">{wp.albanianName}</div>
                        )}
                        <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-sky-400" />
                            Day {wp.day} • {wp.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mountain className="w-3 h-3 text-amber-400" />
                            {wp.elevation}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                        isSelected ? 'text-sky-400 translate-x-0.5' : 'text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Waypoint Details Panel */}
          <div className="md:col-span-6 lg:col-span-7 bg-slate-950/30 p-5 md:overflow-y-auto flex flex-col justify-between">
            {activeWaypoint ? (
              <div className="flex flex-col gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-950/80 px-2 py-0.5 rounded border border-sky-800/60">
                        Day {activeWaypoint.day} • Leg {activeWaypoint.leg}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Car className="w-3 h-3 text-slate-400" />
                        Drive: {activeWaypoint.driveTimeFromPrev}
                      </span>
                    </div>

                    {activeWaypoint.googleMapsUrl && (
                      <a
                        href={activeWaypoint.googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700"
                      >
                        <span>Open Stop in Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-black text-white">{activeWaypoint.name}</h3>
                  {activeWaypoint.albanianName && (
                    <p className="text-xs text-slate-400 italic mt-0.5">
                      Local name: {activeWaypoint.albanianName}
                    </p>
                  )}
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Target Arrival
                    </span>
                    <span className="text-sm font-bold text-white">{activeWaypoint.time}</span>
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Terrain Elevation
                    </span>
                    <span className="text-sm font-bold text-amber-300">
                      {activeWaypoint.elevation}
                    </span>
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Itinerary Day
                    </span>
                    <span className="text-sm font-bold text-sky-400">Day {activeWaypoint.day}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="bg-slate-900/70 border border-slate-800/80 rounded-xl p-3.5">
                  <h4 className="text-xs font-bold text-sky-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Key Expedition Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {activeWaypoint.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-1.5"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Logistics Tip */}
                <div className="bg-sky-950/40 border border-sky-500/30 rounded-xl p-3.5 text-xs text-sky-100 flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sky-300 block mb-0.5">Navigator Advisory</strong>
                    <p className="text-slate-300 leading-relaxed">{activeWaypoint.tips}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-500 py-12">
                Select a stop along the circuit to view logistics and highlights.
              </div>
            )}

            {/* Circuit String footer */}
            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between gap-2 flex-wrap">
              <span>Grand Route: ~{EXPEDITION_META.totalKm} km Total Circuit</span>
              <span className="text-sky-400 font-mono">
                Hyundai H1 8-Seater • Fuel: PETROL
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
