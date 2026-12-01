import React, { useState, useEffect } from 'react';
import { X, Coins, Receipt, UtensilsCrossed, Info } from 'lucide-react';
import {
  EXPEDITION_META,
  FINANCIAL_BREAKDOWN,
  BUDGET_ITEMS,
  DINING_POWER_ITEMS,
  FX_RATES,
} from '../data/expeditionData';

interface BudgetCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BudgetCalculator: React.FC<BudgetCalculatorProps> = ({ isOpen, onClose }) => {
  const [currency, setCurrency] = useState<'GBP' | 'EUR' | 'ALL'>('GBP');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const rates = {
    GBP: 1.0,
    EUR: FX_RATES.gbpToEur,
    ALL: FX_RATES.gbpToAll,
  };

  const currencySymbols = {
    GBP: '£',
    EUR: '€',
    ALL: 'Lek ',
  };

  const formatMoney = (amountGbp: number) => {
    const val = amountGbp * rates[currency];
    if (currency === 'ALL') {
      return `${Math.round(val).toLocaleString()} ALL`;
    }
    return `${currencySymbols[currency]}${val.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-calculator-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="budget-calculator-title" className="text-base sm:text-lg font-bold text-white">
                  Financial Reconciliation & Dining Power
                </h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  100% Reconciled
                </span>
              </div>
              <p className="text-xs text-slate-400">
                £{EXPEDITION_META.masterCapGbp}/person master cap • £{FINANCIAL_BREAKDOWN.totalCap.toLocaleString()} pool for {EXPEDITION_META.travelers} travelers
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Currency selector */}
            <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700 text-xs">
              {(['GBP', 'EUR', 'ALL'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`px-3 py-1.5 rounded font-semibold transition-colors ${
                    currency === curr
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close budget calculator"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
          {/* Top Cards: Key Financials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Master Cap (8 Pax)
              </span>
              <span className="text-xl font-extrabold text-white mt-0.5 block">
                {formatMoney(FINANCIAL_BREAKDOWN.totalCap)}
              </span>
              <span className="text-[11px] text-slate-400 block mt-1">
                {formatMoney(EXPEDITION_META.masterCapGbp)} / traveler
              </span>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider block">
                Upfront Committed
              </span>
              <span className="text-xl font-extrabold text-sky-400 mt-0.5 block">
                {formatMoney(FINANCIAL_BREAKDOWN.totalCommitted)}
              </span>
              <span className="text-[11px] text-slate-400 block mt-1">
                {formatMoney(FINANCIAL_BREAKDOWN.fixedPerPerson)}/pax (Hotels + STN + Prepay)
              </span>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                In-Country & Desk Pool
              </span>
              <span className="text-xl font-extrabold text-emerald-400 mt-0.5 block">
                {formatMoney(FINANCIAL_BREAKDOWN.remainingPool)}
              </span>
              <span className="text-[11px] text-emerald-400/80 block mt-1">
                {formatMoney(FINANCIAL_BREAKDOWN.remainingPerPersonGbp)}/pax (incl. €140 TIA desk)
              </span>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5">
              <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block">
                Daily Food & Drink Budget
              </span>
              <span className="text-xl font-extrabold text-amber-300 mt-0.5 block">
                {formatMoney(FINANCIAL_BREAKDOWN.dailyFoodPerPersonGbp)}
              </span>
              <span className="text-[11px] text-slate-400 block mt-1">
                Per person / day ({formatMoney(FINANCIAL_BREAKDOWN.freeDiningPoolGbp)} total)
              </span>
            </div>
          </div>

          {/* Master Budget Reconciliation Table */}
          <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Receipt className="w-4 h-4 text-sky-400" />
                Master Ledger & Confirmed Receipts Audit
              </h3>
              <span className="text-[11px] text-slate-400">{FX_RATES.rateNote}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="text-left py-2 font-semibold">Expense Category</th>
                    <th className="text-left py-2 font-semibold">Group Total</th>
                    <th className="text-left py-2 font-semibold">
                      Per Traveler ({EXPEDITION_META.travelers})
                    </th>
                    <th className="text-left py-2 font-semibold">Status</th>
                    <th className="text-left py-2 font-semibold">Booking / Logistics Ref</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {BUDGET_ITEMS.map((item, i) => (
                    <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                      <td className="py-2.5 font-bold text-white">{item.category}</td>
                      <td className="py-2.5 font-mono">{formatMoney(item.committedGbp)}</td>
                      <td className="py-2.5 font-mono">{formatMoney(item.perPersonGbp)}</td>
                      <td className="py-2.5">
                        <span
                          className={`tag ${
                            item.statusType === 'desk'
                              ? 'tag-amber'
                              : item.statusType === 'settled'
                              ? 'tag-sky'
                              : ''
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-400 text-[11px]">{item.details}</td>
                    </tr>
                  ))}
                  <tr className="bg-emerald-950/25 font-bold text-emerald-300">
                    <td className="py-3">Grand Total Master Cap (Upfront £600 + In-Country £1,000)</td>
                    <td className="py-3 font-mono">{formatMoney(FINANCIAL_BREAKDOWN.totalCap)}</td>
                    <td className="py-3 font-mono">
                      {formatMoney(FINANCIAL_BREAKDOWN.totalCap / EXPEDITION_META.travelers)}
                    </td>
                    <td className="py-3">
                      <span className="tag">100% Reconciled</span>
                    </td>
                    <td className="py-3 text-emerald-400/80 text-[11px]">
                      Includes £228 hotels, £88.99 STN parking, €140 car desk & £640 food pool
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Organizer Reimbursement Audit Note */}
            <div className="mt-4 p-3.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Upfront Settlement & Security Hold Note:</strong>
                <p className="mt-0.5 text-slate-400 leading-relaxed">
                  Upfront commitments total <strong>{formatMoney(FINANCIAL_BREAKDOWN.sharedUpfrontCommitment)}</strong> ({formatMoney(FINANCIAL_BREAKDOWN.sharedUpfrontPerPerson)} per person: £228.00 hotels + £88.99 Stansted parking + £283.01 van deposit/booking pool). Excluding the lead organizer’s own {formatMoney(FINANCIAL_BREAKDOWN.sharedUpfrontPerPerson)} share, the other 7 travelers owe <strong>{formatMoney(FINANCIAL_BREAKDOWN.reimbursementDueFromOthers)}</strong> upfront. At TIA pickup, €140 (~{formatMoney(FINANCIAL_BREAKDOWN.carDeskBalanceGbp)}) is payable plus a <strong>€1,000 refundable credit card hold</strong> on {EXPEDITION_META.leadOrganizer}’s card.
                </p>
              </div>
            </div>
          </div>

          {/* Luxury Dining Power Simulator */}
          <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-slate-200">
                  Albanian Dining Power (What{' '}
                  {formatMoney(FINANCIAL_BREAKDOWN.dailyDiningAllowanceGbp)} / Day Buys)
                </h3>
              </div>
              <span className="text-xs text-amber-400 font-semibold px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                £640 Group Food & Drink Pool
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              After accounting for the €140 TIA desk balance and £100 petrol, our remaining{' '}
              <strong>{formatMoney(FINANCIAL_BREAKDOWN.freeDiningPoolGbp)}</strong> dining pool gives each of the {EXPEDITION_META.travelers} travelers{' '}
              <strong>{formatMoney(FINANCIAL_BREAKDOWN.dailyDiningAllowanceGbp)} / day</strong>:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {DINING_POWER_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80"
                >
                  <div>
                    <span className="font-semibold text-slate-200 block">{item.name}</span>
                    <span className="text-[10px] text-slate-400">{item.category}</span>
                  </div>
                  <span className="font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40 ml-2 shrink-0">
                    {formatMoney(item.costEur / FX_RATES.gbpToEur)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between text-xs text-slate-400">
          <span>100% reconciled across {EXPEDITION_META.travelers} travelers</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors"
          >
            Close Ledger
          </button>
        </div>
      </div>
    </div>
  );
};
