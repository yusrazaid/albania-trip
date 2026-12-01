import React, { useState } from 'react';
import {
  Compass,
  Coins,
  Presentation,
  Sparkles,
  Printer,
} from 'lucide-react';
import { SlideViewer } from './components/SlideViewer';
import { FriendShowcase } from './components/FriendShowcase';
import { RouteExplorer } from './components/RouteExplorer';
import { BudgetCalculator } from './components/BudgetCalculator';
import { DayScheduleModal } from './components/DayScheduleModal';
import { Slide1, Slide2, Slide3, Slide4, Slide5, Slide6 } from './components/SlideDeck';
import { EXPEDITION_META } from './data/expeditionData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'showcase' | 'slides'>('showcase');
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [slideViewMode, setSlideViewMode] = useState<'presentation' | 'document'>('presentation');

  const [isRouteModalOpen, setIsRouteModalOpen] = useState<boolean>(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState<boolean>(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState<boolean>(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col selection:bg-sky-500 selection:text-white font-sans">
      {/* Universal Top Navigation Header */}
      <nav className="no-print sticky top-0 z-40 h-16 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md px-3 sm:px-8 flex items-center justify-between gap-2">
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-black text-sm shrink-0">
            AL
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xs sm:text-base text-white tracking-tight truncate">
                Albania Expedition
              </span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 hidden md:inline-block whitespace-nowrap">
                {EXPEDITION_META.dates}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">
              {EXPEDITION_META.circuitSummary} • Lead: {EXPEDITION_META.leadOrganizer}
            </p>
          </div>
        </div>

        {/* Center: Main View Switcher */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('showcase')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'showcase'
                ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Friend Showcase</span>
            <span className="sm:hidden">Overview</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('slides')}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'slides'
                ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Presentation className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">6-Slide Deck</span>
            <span className="sm:hidden">Slides</span>
          </button>
        </div>

        {/* Right: Quick Tools & Print */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsRouteModalOpen(true)}
            className="hidden lg:flex items-center gap-1.5 text-xs font-medium px-2.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-300 border border-slate-800 transition-colors whitespace-nowrap"
            title={`Inspect ~${EXPEDITION_META.totalKm}km Route`}
          >
            <Compass className="w-3.5 h-3.5 text-sky-400" />
            <span>~{EXPEDITION_META.totalKm}km Route</span>
          </button>

          <button
            type="button"
            onClick={() => setIsBudgetModalOpen(true)}
            className="hidden lg:flex items-center gap-1.5 text-xs font-medium px-2.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-slate-800 transition-colors whitespace-nowrap"
            title="Open Master Budget"
          >
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
            <span>Budget</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition-colors whitespace-nowrap"
            title="Print or Save All Slides as PDF"
            aria-label="Print PDF"
          >
            <Printer className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">Print PDF</span>
          </button>
        </div>
      </nav>

      {/* Main Content View Container */}
      <main className="flex-1 w-full overflow-y-auto">
        {activeTab === 'showcase' ? (
          <div className="pt-4">
            <FriendShowcase
              onOpenDeckView={() => setActiveTab('slides')}
              onOpenRouteModal={() => setIsRouteModalOpen(true)}
              onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
              onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
            />
          </div>
        ) : (
          <div className="min-h-[calc(100vh-4rem)] md:h-[calc(100vh-4rem)] flex flex-col">
            <SlideViewer
              currentSlide={currentSlide}
              setCurrentSlide={setCurrentSlide}
              viewMode={slideViewMode}
              setViewMode={setSlideViewMode}
              onOpenRouteModal={() => setIsRouteModalOpen(true)}
              onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
              onOpenScheduleModal={() => setIsScheduleModalOpen(true)}
            />
          </div>
        )}
      </main>

      {/* Dedicated Print Container: Pre-rendered A4 Landscape Slides 1 to 6 */}
      <div className="hidden print:block print-only">
        <Slide1 />
        <Slide2 />
        <Slide3 />
        <Slide4 />
        <Slide5 />
        <Slide6 />
      </div>

      {/* Companion Modals */}
      <RouteExplorer isOpen={isRouteModalOpen} onClose={() => setIsRouteModalOpen(false)} />

      <BudgetCalculator isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} />

      <DayScheduleModal isOpen={isScheduleModalOpen} onClose={() => setIsScheduleModalOpen(false)} />
    </div>
  );
}
