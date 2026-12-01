import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Car,
  Coins,
  Compass,
  ExternalLink,
  CheckCircle2,
  Presentation,
  Printer,
  Hotel,
  Mountain,
  UtensilsCrossed,
  Plane,
  ParkingSquare,
  FileCheck2,
  ShieldAlert,
  Navigation,
  Fuel,
  CalendarDays,
  Phone,
} from 'lucide-react';
import {
  EXPEDITION_META,
  FINANCIAL_BREAKDOWN,
  BUDGET_ITEMS,
  ITINERARY,
  ALBANIAN_PHRASES,
  REMAINING_BUDGET,
  VERIFIED_TRAVEL_LOGISTICS,
} from '../data/expeditionData';
import { VanSeatingRoster } from './VanSeatingRoster';
import { FeastSimulator } from './FeastSimulator';
import { RouteMapVisualizer } from './RouteMapVisualizer';
import { getScheduleIcon } from '../utils/scheduleIcon';

interface FriendShowcaseProps {
  onOpenDeckView: () => void;
  onOpenRouteModal: () => void;
  onOpenBudgetModal: () => void;
  onOpenScheduleModal: () => void;
}

export const FriendShowcase: React.FC<FriendShowcaseProps> = ({
  onOpenDeckView,
  onOpenRouteModal,
  onOpenBudgetModal,
  onOpenScheduleModal,
}) => {
  const [selectedDayTab, setSelectedDayTab] = useState<number>(1);
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(EXPEDITION_META.takeoffTimestamp).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyPhrase = (phrase: string) => {
    navigator.clipboard?.writeText(phrase);
    setCopiedPhrase(phrase);
    setTimeout(() => setCopiedPhrase(null), 2000);
  };

  const currentDayData = ITINERARY.find((d) => d.day === selectedDayTab) || ITINERARY[0];

  return (
    <div className="w-full flex flex-col gap-10 pb-20 px-4 sm:px-8 max-w-7xl mx-auto text-slate-100 selection:bg-sky-500 selection:text-white">
      {/* 1. HERO PITCH BANNER */}
      <section className="relative pt-6 sm:pt-10 overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72 bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-purple-500/15 blur-3xl -z-10 rounded-full pointer-events-none"></div>

        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
            BALKAN GRAND CIRCUIT • DEC 3 – 6, 2026 • {EXPEDITION_META.travelers} TRAVELERS
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {EXPEDITION_META.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl font-normal leading-relaxed">
            {EXPEDITION_META.tagline}
          </p>

          {/* Live Countdown Clock */}
          <div className="pt-2 pb-2">
            <div className="inline-flex items-center gap-3 sm:gap-6 bg-slate-900/90 border border-slate-800/90 backdrop-blur-md px-4 sm:px-6 py-3 rounded-2xl shadow-xl">
              <div className="flex flex-col items-center min-w-[48px]">
                <span className="text-xl sm:text-3xl font-black font-mono text-sky-400">
                  {timeLeft.days}
                </span>
                <span className="text-[10px] uppercase font-semibold text-slate-400">Days</span>
              </div>
              <span className="text-xl font-mono text-slate-600">:</span>
              <div className="flex flex-col items-center min-w-[48px]">
                <span className="text-xl sm:text-3xl font-black font-mono text-white">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase font-semibold text-slate-400">Hours</span>
              </div>
              <span className="text-xl font-mono text-slate-600">:</span>
              <div className="flex flex-col items-center min-w-[48px]">
                <span className="text-xl sm:text-3xl font-black font-mono text-white">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase font-semibold text-slate-400">Minutes</span>
              </div>
              <span className="text-xl font-mono text-slate-600">:</span>
              <div className="flex flex-col items-center min-w-[48px]">
                <span className="text-xl sm:text-3xl font-black font-mono text-emerald-400">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="text-[10px] uppercase font-semibold text-slate-400">Seconds</span>
              </div>
            </div>
            <div className="text-[11px] text-slate-400 mt-2">
              {EXPEDITION_META.flightInbound} • Stansted Entry Dec 3 @ 03:00 AM
            </div>
          </div>

          {/* 4 Hero Pillars Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 text-center">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Group Roster
              </span>
              <span className="text-sm sm:text-base font-bold text-white">
                {EXPEDITION_META.travelers} Adult Adventurers
              </span>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 text-center">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Total Circuit
              </span>
              <span className="text-sm sm:text-base font-bold text-sky-400">
                ~{EXPEDITION_META.totalKm} km Loop
              </span>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 text-center">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Confirmed Fleet
              </span>
              <span className="text-sm sm:text-base font-bold text-indigo-300">
                Hyundai H1 (Petrol)
              </span>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 text-center">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Budget Discipline
              </span>
              <span className="text-sm sm:text-base font-bold text-emerald-400">
                £{EXPEDITION_META.masterCapGbp} Master Cap
              </span>
            </div>
          </div>

          {/* Quick Jump Action Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <a
              href="#bookings-hub"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Confirmed Bookings & Pickup</span>
            </a>

            <a
              href="#van-seating"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all"
            >
              <Car className="w-4 h-4" />
              <span>8-Seat Van Roster</span>
            </a>

            <a
              href="#feast-simulator"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Dining Simulator</span>
            </a>

            <a
              href="#route-visualizer"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
            >
              <Compass className="w-4 h-4 text-sky-400" />
              <span>~{EXPEDITION_META.totalKm}km Elevation</span>
            </a>

            <button
              type="button"
              onClick={onOpenDeckView}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-600 text-white font-semibold text-xs border border-indigo-500/40 transition-all"
            >
              <Presentation className="w-4 h-4 text-indigo-200" />
              <span>6-Slide Briefing</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE THREE CORE VALUE PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Hotel className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Confirmed Comfort on a Cap</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every night is locked in for all 8 travelers: <strong>Georgemishel Guest House</strong> in Berat (£74), <strong>Sea & Sand Hotel</strong> (2 rooms, Vlorë, £81), and <strong>AM Apartment Tirana</strong> (2 rooms, £73) — paired with a Radius <strong>Hyundai H1 Automatic 8-Seater (Petrol)</strong>.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Verified Hotel Average:</span>
            <span className="font-bold text-sky-400">
              £{FINANCIAL_BREAKDOWN.hotelsPerNightPerPersonGbp.toFixed(2)} / night / person (£228 total)
            </span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Mountain className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">The ~650 km Grand Circuit</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Seamless flow matching all 3 hotel bookings: Berat’s 1,000 windows & Chef Toska, the Vjosa river gorge to <strong>Bënja Thermal Baths</strong>, Tepelenë spit-roast lamb, Vlorë coast, the <strong>1,043m Llogara Pass</strong>, Tirana lights, and Krujë’s 400-year-old bazaar.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Early Dec Daylight:</span>
            <span className="font-bold text-indigo-300">06:48 Sunrise – 16:11 Sunset</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Coins className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Astonishing Dining Power</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Even after budgeting the <strong>€140 (~£117) TIA car desk balance</strong> and <strong>£100 petrol</strong> out of our £1,000 in-country pool, <strong>£{FINANCIAL_BREAKDOWN.freeDiningPoolGbp} remains exclusively for feasts, lunches & coffees</strong> — giving everyone <strong>£20.00 (€24) every day</strong>.
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Pure Food & Drink Pool:</span>
            <span className="font-bold text-emerald-400">
              £{FINANCIAL_BREAKDOWN.foodPoolPerPersonGbp.toFixed(2)} / person (£640 group)
            </span>
          </div>
        </div>
      </section>

      {/* 2B. VERIFIED BOOKINGS & PICKUP COMMAND HUB */}
      <section
        id="bookings-hub"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Verified Reservations
            </span>
            <h2 className="text-xl font-bold text-white">
              Confirmed Bookings, Hotels & Car Pickup Protocol
            </h2>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 self-start sm:self-auto">
            Flights • Parking • 3 Hotels • Car Voucher Linked
          </span>
        </div>

        {/* Flights + Parking + Car Summary Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Ryanair & Stansted Parking */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                <Plane className="w-4 h-4" />
                <span>Ryanair Flights (STN ⇄ TIA)</span>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Check-in Open
              </span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-300">
              <div>
                <strong>Outbound:</strong> {VERIFIED_TRAVEL_LOGISTICS.flights.outbound}
              </div>
              <div>
                <strong>Return:</strong> {VERIFIED_TRAVEL_LOGISTICS.flights.inbound}
              </div>
              <div className="text-[11px] text-slate-400">
                {VERIFIED_TRAVEL_LOGISTICS.flights.bookingsSummary}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs">
                  <ParkingSquare className="w-4 h-4" />
                  <span>{VERIFIED_TRAVEL_LOGISTICS.ukParking.facility}</span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  £{VERIFIED_TRAVEL_LOGISTICS.ukParking.paidGbp.toFixed(2)} Paid
                </span>
              </div>
              <div className="text-xs text-slate-300">
                Entry: <strong>{VERIFIED_TRAVEL_LOGISTICS.ukParking.entry}</strong> • Exit:{' '}
                <strong>{VERIFIED_TRAVEL_LOGISTICS.ukParking.exit}</strong>
              </div>
              <div className="text-[11px] text-slate-400">
                Postcode <strong>{VERIFIED_TRAVEL_LOGISTICS.ukParking.postcode}</strong> •{' '}
                {VERIFIED_TRAVEL_LOGISTICS.ukParking.access}.{' '}
                <span className="text-amber-300">
                  Note: 1 car booked — confirm Stansted transport for the other travelers for 03:00 AM.
                </span>
              </div>
            </div>
          </div>

          {/* Radius Car Rental & Mandatory Docs */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Car className="w-4 h-4" />
                <span>Radius Car Rental (Ref: {VERIFIED_TRAVEL_LOGISTICS.carRental.ref})</span>
              </div>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Fuel className="w-3 h-3" />
                PETROL • €140 Due at Desk
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div>
                <strong>Pickup:</strong> {EXPEDITION_META.vehiclePickup} —{' '}
                {VERIFIED_TRAVEL_LOGISTICS.carRental.pickupLocation}
              </div>
              <div>
                <strong>Drop-off Cutoff:</strong> {EXPEDITION_META.vehicleDropoffCutoff}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <Phone className="w-3 h-3 text-sky-400 shrink-0" />
                <span>
                  Supplier: {EXPEDITION_META.vehicleSupplierPhone} /{' '}
                  {EXPEDITION_META.vehicleSupplierAltPhone}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div>
                <span className="font-bold text-sky-300 block mb-1 uppercase text-[10px]">
                  Mandatory at TIA Desk
                </span>
                <ul className="space-y-1 text-slate-300">
                  {VERIFIED_TRAVEL_LOGISTICS.carRental.mandatoryDocs.map((doc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-sky-400">•</span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-bold text-amber-300 block mb-1 uppercase text-[10px]">
                  Critical Rules & Penalties
                </span>
                <ul className="space-y-1 text-slate-300">
                  {VERIFIED_TRAVEL_LOGISTICS.carRental.criticalRules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-400">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Confirmed Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {VERIFIED_TRAVEL_LOGISTICS.hotels.map((h) => (
            <div
              key={h.night}
              className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                    Night {h.night} • {h.dates}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    £{h.priceGbp.toFixed(0)}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{h.name}</h3>
                <p className="text-[11px] text-slate-400">
                  {h.city} • {h.rooms} • {h.status}
                </p>
                <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">{h.parkingNote}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center justify-between gap-2">
                <span>{h.checkInNote}</span>
                <span
                  className={`shrink-0 font-semibold ${
                    h.breakfastIncluded ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  {h.breakfastIncluded ? '✓ Breakfast' : 'No Breakfast'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE VAN CABIN & SEAT CLAIMER */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
              Group Roster & Cabin
            </span>
            <h2 className="text-xl font-bold text-white">
              {EXPEDITION_META.vehicleShort} — 8-Seat Plan
            </h2>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Ref: {EXPEDITION_META.vehicleBookingRef} • Automatic • Fuel: PETROL
          </span>
        </div>
        <VanSeatingRoster />
      </section>

      {/* 4. ROUTE & ELEVATION VISUALIZER */}
      <section>
        <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
          <div>
            <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
              Circuit Intel
            </span>
            <h2 className="text-xl font-bold text-white">Scenic Route & Elevation Profile</h2>
          </div>
          <button
            type="button"
            onClick={onOpenRouteModal}
            className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-semibold py-1"
          >
            <span>Open Detailed Waypoint Inspector</span>
            <Navigation className="w-3.5 h-3.5" />
          </button>
        </div>
        <RouteMapVisualizer />
      </section>

      {/* 5. DAY-BY-DAY MASTER ITINERARY */}
      <section
        id="itinerary"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Day-by-Day Master Itinerary
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Confirmed Stays & Winter Daylight
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Synced with Berat (N1), Vlorë (N2), Tirana (N3) hotels & 22:00 car return cutoff
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Day Tabs */}
            <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 overflow-x-auto">
              {ITINERARY.map((day) => (
                <button
                  key={day.day}
                  type="button"
                  onClick={() => setSelectedDayTab(day.day)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all shrink-0 ${
                    selectedDayTab === day.day
                      ? 'bg-sky-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Day {day.day}: {day.weekday.slice(0, 3)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenScheduleModal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Timeline Modal</span>
            </button>
          </div>
        </div>

        {/* Selected Day Content */}
        <div className="pt-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  {currentDayData.weekday}, {currentDayData.date}
                </span>
                <span className="text-[11px] font-mono text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {currentDayData.driveSummary}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mt-1">
                {currentDayData.title} — {currentDayData.subtitle}
              </h4>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
                <span className="text-slate-400 block text-[10px]">Overnight Lodging:</span>
                <strong className="text-slate-200">{currentDayData.hotel}</strong>
              </div>
              {currentDayData.breakfastIncluded && (
                <span className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Breakfast Included
                </span>
              )}
              <a
                href={currentDayData.googleMapsLegUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Navigate Day {currentDayData.day}</span>
              </a>
            </div>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-2.5 pt-2">
            {currentDayData.schedule.map((item, idx) => {
              const isFeast = item.isSpecial;
              return (
                <div
                  key={idx}
                  className={`${
                    isFeast
                      ? 'bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-950/30'
                      : 'bg-slate-950/50 hover:bg-slate-950/80 border-slate-800/80 hover:border-slate-700'
                  } border rounded-xl p-3.5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isFeast
                          ? 'text-amber-400 bg-amber-950/80 border-amber-500/40'
                          : 'text-sky-400 bg-sky-950/60 border-sky-500/30'
                      } border px-2.5 py-1 rounded shrink-0 inline-flex items-center gap-1.5`}
                    >
                      {getScheduleIcon(item.iconType, 'w-3.5 h-3.5')}
                      <span>{item.time}</span>
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="text-xs sm:text-sm font-bold text-white">
                          {item.activity}
                        </h5>
                        {item.specialBadge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wider">
                            {item.specialBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        {item.details}
                      </p>
                      {item.note && (
                        <div className="mt-2 text-[11px] font-mono text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{item.note}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800 self-start sm:self-auto shrink-0">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TRIP LOGISTICS & BUDGET BREAKDOWN */}
      <section className="space-y-6" id="trip-logistics">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Trip Logistics & Receipts
            </span>
            <h2 className="text-xl font-bold text-white">
              Reconciled Budget (£1,600 Pool • £200 / Person)
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenBudgetModal}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
          >
            <Coins className="w-3.5 h-3.5" />
            <span>Open Multi-Currency Ledger</span>
          </button>
        </div>

        {/* Budget Highlight Banner */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                <span>In-Country & TIA Desk Cash Allocation</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  £200 / Person Cap • {EXPEDITION_META.travelers} Travelers
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Includes €140 TIA car desk balance, petrol fuel, spit-roast feast, group dinners, lunches, teas & castles
              </p>
            </div>

            <div className="inline-flex items-center gap-3 sm:gap-4 bg-slate-950/90 border border-slate-800 px-4 py-2.5 rounded-xl font-mono text-xs shadow-inner self-start sm:self-auto">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block font-sans font-medium">
                  Initial
                </span>
                <span className="text-sm font-bold text-white">
                  £{REMAINING_BUDGET.initial.toLocaleString()}
                </span>
              </div>
              <span className="text-slate-700 font-bold">|</span>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block font-sans font-medium">
                  Upfront
                </span>
                <span className="text-sm font-bold text-amber-400">
                  £{REMAINING_BUDGET.spent.toLocaleString()}
                </span>
              </div>
              <span className="text-slate-700 font-bold">|</span>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block font-sans font-medium">
                  In-Country
                </span>
                <span className="text-sm font-bold text-emerald-400">
                  £{REMAINING_BUDGET.remaining.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Remaining Budget Line Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-5">
            {REMAINING_BUDGET.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 rounded-xl p-3.5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h4 className="text-xs font-bold text-white">{item.category}</h4>
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                        item.statusType === 'desk'
                          ? 'text-amber-300 bg-amber-500/10 border-amber-500/25'
                          : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      }`}
                    >
                      £{item.amountGbp}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{item.details}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Per Person ({EXPEDITION_META.travelers} pax):</span>
                  <span className="font-mono font-semibold text-slate-300">
                    £{item.perPersonGbp.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Master Group Ledger Table + What You Pay Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 flex-wrap">
                  <span>📊 Master Group Ledger (£1,600 Total Cap)</span>
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    100% Mathematically Reconciled
                  </span>
                </h3>
                <span className="text-[10px] text-slate-500 sm:hidden">Scroll table →</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 px-3 text-left font-semibold">CATEGORY / LINE ITEM</th>
                      <th className="py-2 px-3 text-right font-semibold">GROUP</th>
                      <th className="py-2 px-3 text-right font-semibold">PER PAX</th>
                      <th className="py-2 px-3 text-right font-semibold">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {BUDGET_ITEMS.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 text-slate-200">
                          <div className="font-semibold text-white">{item.category}</div>
                          <div className="text-[10px] text-slate-400">{item.details}</div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-100 whitespace-nowrap">
                          £{item.committedGbp.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-300 whitespace-nowrap">
                          £{item.perPersonGbp.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                              item.statusType === 'settled'
                                ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                                : item.statusType === 'desk'
                                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-emerald-950/25 font-bold">
                      <td className="py-3 px-3 text-emerald-300">
                        Total Master Cap (Upfront £600 + In-Country £1,000)
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-emerald-400">£1,600.00</td>
                      <td className="py-3 px-3 text-right font-mono text-emerald-400">£200.00</td>
                      <td className="py-3 px-3 text-right">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Balanced
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 pt-3 mt-3 border-t border-slate-800">
              * Confirmed upfront receipts: Hotels (£228.00) + Stansted Short Stay Green (£88.99) = £316.99, plus £283.01 van deposit/flight pool = £600.00 (£75.00/pax).
            </div>
          </div>

          {/* What YOU Pay Card (Zero double-counting!) */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border border-sky-500/30 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">Your £200 Per-Person Breakdown</h4>
                <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  £200.00 Total
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-800 font-semibold text-sky-300">
                  <span>1. Upfront Share (Paid Pre-Trip):</span>
                  <span className="font-mono font-bold">£75.00</span>
                </div>
                <div className="pl-3 space-y-1 text-[11px] text-slate-400">
                  <div className="flex justify-between">
                    <span>• 3 Nights Hotels (£228 / 8)</span>
                    <span className="font-mono">£28.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Stansted Parking (£88.99 / 8)</span>
                    <span className="font-mono">£11.12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Van Prepay & Booking Pool</span>
                    <span className="font-mono">£35.38</span>
                  </div>
                </div>

                <div className="flex items-center justify-between py-1.5 pt-2 border-b border-slate-800 font-semibold text-emerald-400">
                  <span>2. In-Country & TIA Desk Share:</span>
                  <span className="font-mono font-bold">£125.00</span>
                </div>
                <div className="pl-3 space-y-1 text-[11px] text-slate-400">
                  <div className="flex justify-between">
                    <span>• Radius TIA Desk Balance (€140 / 8)</span>
                    <span className="font-mono">£14.63</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Hyundai H1 Petrol Fuel (£100 / 8)</span>
                    <span className="font-mono">£12.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Spit-Roast, Dinners, Lunches & Teas</span>
                    <span className="font-mono">£80.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Castles, Wash (€5–10) & Buffer</span>
                    <span className="font-mono">£17.87</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-slate-800/80 bg-slate-950/50 p-3 rounded-xl">
              <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                <span>Grand Total Per Person</span>
                <span className="font-mono text-emerald-400">£75 + £125 = £200.00</span>
              </div>
              <p className="text-[11px] text-slate-400">
                7 travelers owe <strong>£75.00</strong> upfront (£525 total to Zaid) and contribute <strong>£125.00</strong> into the in-country pool.
              </p>
            </div>
          </div>
        </div>

        {/* Feast Simulator */}
        <FeastSimulator />
      </section>

      {/* 7. ALBANIAN PHRASEBOOK & ROADTRIP CHEAT SHEET */}
      <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>🇦🇱 Albanian Roadtrip Phrasebook & Fuel Cheat Sheet</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tap any phrase card to copy it to your clipboard (includes critical PETROL phrase!)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
          {ALBANIAN_PHRASES.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleCopyPhrase(item.phrase)}
              className="bg-slate-950/70 hover:bg-slate-800/60 border border-slate-800 hover:border-sky-500/50 p-3.5 rounded-xl transition-all cursor-pointer group text-left w-full"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-sky-400 group-hover:text-sky-300">
                  {item.phrase}
                </span>
                <span className="text-[10px] text-slate-400 group-hover:text-slate-200 shrink-0">
                  {copiedPhrase === item.phrase ? '✓ Copied!' : 'Copy'}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">/{item.phonetic}/</div>
              <div className="text-xs font-medium text-slate-200 mt-1">{item.english}</div>
            </button>
          ))}
        </div>
      </section>

      {/* 8. EXECUTIVE PRESENTATION DECK CTA BANNER */}
      <section className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-sky-950/60 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Presentation className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">
              Official Master Presentation Deck (6 Slides)
            </h3>
          </div>
          <p className="text-xs text-slate-300 max-w-xl">
            View the 6-slide executive briefing with keyboard navigation, mobile-friendly deck cards, and 297mm × 210mm A4 landscape print-to-PDF export.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDeckView}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/25 transition-all"
          >
            <Presentation className="w-4 h-4" />
            <span>Launch Slide Deck</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
            title="Export all 6 slides to PDF"
          >
            <Printer className="w-4 h-4 text-emerald-400" />
            <span>Print PDF</span>
          </button>
        </div>
      </section>
    </div>
  );
};
