import React from 'react';
import { Car, CheckCircle2, Luggage, Fuel, Users } from 'lucide-react';
import { TravelerSeat } from '../types';
import {
  INITIAL_TRAVELER_SEATS,
  EXPEDITION_META,
  FINANCIAL_BREAKDOWN,
} from '../data/expeditionData';

export const VanSeatingRoster: React.FC = () => {
  const seats = INITIAL_TRAVELER_SEATS;
  const assignedCount = seats.filter((s) => s.isClaimed).length;

  return (
    <div
      className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden"
      id="van-seating"
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-white tracking-tight">
                {EXPEDITION_META.vehicle} — Cabin & Roles
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                8 Seats ({assignedCount} Locked • {seats.length - assignedCount} Flex)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Ref: {EXPEDITION_META.vehicleBookingRef} • Radius Car Rental • Automatic • Fuel: PETROL
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-950/70 px-3 py-1.5 rounded-lg border border-slate-800 self-start sm:self-auto">
          <Users className="w-3.5 h-3.5 text-sky-400" />
          <span>Finalize seats in trip WhatsApp group</span>
        </div>
      </div>

      {/* Quick Summary Pill Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-5">
        <div className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-3 text-center">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 block mb-1">
            Lead Driver
          </span>
          <span className="text-xs font-bold text-sky-400">{EXPEDITION_META.leadOrganizer}</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-3 text-center">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 block mb-1">
            Cabin Capacity
          </span>
          <span className="text-xs font-bold text-emerald-400">
            {EXPEDITION_META.travelers} Adult Seats
          </span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-3 text-center">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 block mb-1">
            Voucher Capacity
          </span>
          <span className="text-xs font-bold text-indigo-300">5 Big + 1 Small Case</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-3 text-center">
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 block mb-1">
            Upfront Pool Share
          </span>
          <span className="text-xs font-bold text-amber-400">
            £{FINANCIAL_BREAKDOWN.fixedPerPerson.toFixed(2)} / person
          </span>
        </div>
      </div>

      {/* Van Visual Cabin Layout */}
      <div className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-4 sm:p-5 relative">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            Interior Cabin Layout (8 Seats • Front ➔ Rear Cargo)
          </span>
          <span className="text-[11px] text-slate-500 font-normal normal-case">
            Roadtrip roles assigned per seat row
          </span>
        </div>

        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {/* Row 1: Cockpit (Driver & Co-Pilot) */}
          <div className="border border-slate-800/80 bg-slate-900/50 rounded-xl p-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Row 1: Cockpit & Navigation</span>
              <span className="text-slate-400 text-[10px]">2 Front Seats</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {seats.slice(0, 2).map((seat) => renderSeatCard(seat))}
            </div>
          </div>

          {/* Row 2: Mid-Cabin (3 Adult Seats) */}
          <div className="border border-slate-800/80 bg-slate-900/50 rounded-xl p-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Row 2: Mid-Cabin Executive Bench</span>
              <span className="text-slate-400 text-[10px]">3 Adult Seats • Full Legroom</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {seats.slice(2, 5).map((seat) => renderSeatCard(seat))}
            </div>
          </div>

          {/* Row 3: Rear-Cabin (3 Adult Seats) */}
          <div className="border border-slate-800/80 bg-slate-900/50 rounded-xl p-3">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Row 3: Panoramic Rear Bench</span>
              <span className="text-slate-400 text-[10px]">3 Adult Seats • Elevated Glass</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {seats.slice(5, 8).map((seat) => renderSeatCard(seat))}
            </div>
          </div>

          {/* Rear Cargo Bay */}
          <div className="border border-dashed border-sky-500/30 bg-sky-950/20 rounded-xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                <Luggage className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">
                  Luggage Guidance: Pack Soft Backpacks / Duffels
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Voucher specifies 5 big + 1 small suitcases max with all 8 seats up — soft bags pack cleanly without blocking the rear window.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/25 flex items-center gap-1">
                <Fuel className="w-3.5 h-3.5" />
                Fuel: PETROL
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function renderSeatCard(seat: TravelerSeat) {
  const isDriver = seat.position === 'driver';

  return (
    <div
      key={seat.seatId}
      className={`p-3 rounded-xl border flex flex-col justify-between min-h-[96px] text-left w-full ${
        seat.isClaimed
          ? isDriver
            ? 'bg-sky-950/40 border-sky-500/40'
            : 'bg-slate-800/80 border-slate-700/80'
          : 'bg-slate-900/50 border-slate-800'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="text-[10px] uppercase font-semibold text-slate-400">
            {isDriver ? 'Driver (Locked)' : `Row ${seat.row} • ${seat.position}`}
          </span>
          {seat.isClaimed ? (
            <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              <CheckCircle2 className="w-2.5 h-2.5" /> Assigned
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700">
              Open Role
            </span>
          )}
        </div>

        {seat.isClaimed ? (
          <div>
            <h4 className="text-xs font-bold text-white">{seat.travelerName}</h4>
            <p className="text-[11px] text-sky-400 font-medium mt-0.5 leading-snug">{seat.role}</p>
          </div>
        ) : (
          <div>
            <h4 className="text-xs font-bold text-slate-200 leading-snug">{seat.role}</h4>
            {seat.notes && (
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{seat.notes}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
