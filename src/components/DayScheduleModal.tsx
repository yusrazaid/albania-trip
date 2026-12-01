import React, { useState, useEffect } from 'react';
import {
  X,
  CalendarDays,
  Clock,
  MapPin,
  Hotel,
  Sunset,
  Navigation,
} from 'lucide-react';
import { ITINERARY } from '../data/expeditionData';
import { getScheduleIcon } from '../utils/scheduleIcon';

interface DayScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DayScheduleModal: React.FC<DayScheduleModalProps> = ({ isOpen, onClose }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentDay = ITINERARY[selectedDayIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-schedule-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="day-schedule-modal-title" className="text-base sm:text-lg font-bold text-white">
                  Day-by-Day Master Schedule
                </h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  4 Days / 3 Nights
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Aligned with Confirmed Hotels, Flights & Winter Daylight (06:48–16:11)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close schedule modal"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Day Selector Pills */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0">
          {ITINERARY.map((day, idx) => (
            <button
              key={day.day}
              type="button"
              onClick={() => setSelectedDayIndex(idx)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                selectedDayIndex === idx
                  ? 'bg-sky-950/80 border-sky-400 shadow-sm text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">
                Day {day.day} • {day.weekday.slice(0, 3)}
              </div>
              <div className="text-xs font-bold truncate mt-0.5 text-slate-200">{day.title}</div>
              <div className="text-[10px] text-slate-400">{day.date}</div>
            </button>
          ))}
        </div>

        {/* Selected Day Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Day Overview Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-sky-950/40 via-indigo-950/30 to-slate-900 border border-sky-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
                  {currentDay.date} ({currentDay.weekday})
                </span>
                <span className="text-[10px] font-mono text-slate-300 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                  {currentDay.driveSummary}
                </span>
              </div>
              <h3 className="text-xl font-black text-white">{currentDay.title}</h3>
              <p className="text-xs text-slate-300">{currentDay.subtitle}</p>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <div className="bg-slate-900/90 border border-slate-700/80 rounded-lg p-2.5 text-xs text-slate-200">
                <div className="flex items-center gap-1.5 text-sky-300 font-semibold mb-1">
                  <Hotel className="w-3.5 h-3.5 text-sky-400" />
                  Overnight Base
                </div>
                <div className="font-bold text-white text-[11px]">{currentDay.hotel}</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">
                  {currentDay.breakfastIncluded
                    ? '✓ Breakfast Included'
                    : 'Local café / bakery breakfast'}
                </div>
              </div>

              <a
                href={currentDay.googleMapsLegUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold transition-colors"
              >
                <Navigation className="w-3 h-3" />
                <span>Open Day {currentDay.day} Route</span>
              </a>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              Schedule Timeblocks
            </h4>

            <div className="relative pl-6 border-l-2 border-slate-800 space-y-4 ml-3">
              {currentDay.schedule.map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-sky-400 group-hover:bg-sky-400 transition-colors"></div>

                  <div
                    className={`p-3 rounded-xl border transition-all ${
                      item.isSpecial
                        ? 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-950/30'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-mono text-xs font-extrabold px-2 py-0.5 rounded border inline-flex items-center gap-1.5 ${
                            item.isSpecial
                              ? 'text-amber-400 bg-amber-950/80 border-amber-500/50'
                              : 'text-sky-400 bg-sky-950/80 border-sky-800/50'
                          }`}
                        >
                          {getScheduleIcon(item.iconType, 'w-3 h-3')}
                          <span>{item.time}</span>
                        </span>
                        {item.specialBadge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wider">
                            {item.specialBadge}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                        {item.location}
                      </span>
                    </div>
                    <h5 className="text-sm font-bold text-white">{item.activity}</h5>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.details}</p>
                    {item.note && (
                      <div className="mt-2 text-[11px] font-mono text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                        <span className="font-bold text-amber-400 uppercase text-[10px]">Note:</span>
                        <span>{item.note}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2 text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2 text-amber-300/90">
            <Sunset className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Early Dec sunset: ~16:11. High passes & mountain crossings scheduled in daylight.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
