import React, { useState } from 'react';

export default function QuickCalculator() {
  const [grossWeight, setGrossWeight] = useState(4200);
  const [cages, setCages] = useState(140);
  const [tarePerCage] = useState(5.14); // approx ~720kg total
  const [purchaseRate, setPurchaseRate] = useState(94);
  const [salesRate, setSalesRate] = useState(108);
  const [tripExpense, setTripExpense] = useState(5500);

  const totalTare = Math.round(cages * tarePerCage);
  const netWeight = Math.max(grossWeight - totalTare, 0);

  const farmCost = Math.round(netWeight * purchaseRate);
  const totalCost = farmCost + tripExpense;
  const salesRevenue = Math.round(netWeight * salesRate);
  const netProfit = salesRevenue - totalCost;
  const profitPerKg = netWeight > 0 ? (netProfit / netWeight).toFixed(2) : 0;

  return (
    <section
      id="calculator"
      className="py-16 md:py-24 bg-white dark:bg-slate-900 border-t border-b border-slate-200 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-3.5 py-1 rounded-full border border-red-200 dark:border-red-800/60">
            Quick Tare &amp; Profit Tool
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            Calculate Net Weight &amp; Trip Profit Instantly.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            See how the system automatically subtracts empty cages and gives you your true net profit per kg.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-fb-card dark:shadow-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Gross Weight (Weighbridge)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={grossWeight}
                  onChange={(e) => setGrossWeight(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold">
                  kg
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Loaded Cages Count
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={cages}
                  onChange={(e) => setCages(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold">
                  cages
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Empty Cage Tare (Auto)
              </label>
              <div className="w-full bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/60 rounded-xl px-3.5 py-2.5 text-sm font-bold text-brand-700 dark:text-red-300">
                -{totalTare} kg ({cages} × ~5.1 kg)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Farm Purchase Rate
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={purchaseRate}
                  onChange={(e) => setPurchaseRate(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold">
                  ₹/kg
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Wholesale Sales Rate
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={salesRate}
                  onChange={(e) => setSalesRate(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 focus:outline-none focus:border-emerald-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                  ₹/kg
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Trip Diesel + Toll Expenses
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={tripExpense}
                  onChange={(e) => setTripExpense(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold">
                  ₹
                </span>
              </div>
            </div>
          </div>

          {/* Results Bar */}
          <div className="p-5 rounded-xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Net Bird Payload:</span>
              <span className="text-2xl font-black text-white">{netWeight.toLocaleString()} kg</span>
            </div>

            <div className="h-8 w-px bg-slate-700 hidden sm:block" />

            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Total Trip Expense:</span>
              <span className="text-xl font-bold text-amber-400">
                ₹{tripExpense.toLocaleString()}
              </span>
            </div>

            <div className="h-8 w-px bg-slate-700 hidden sm:block" />

            <div className="text-center sm:text-right">
              <span className="text-[11px] text-emerald-400 block font-bold uppercase">
                Estimated Net Profit:
              </span>
              <span className="text-2xl font-black text-emerald-400 font-mono">
                {netProfit >= 0 ? '+' : ''}₹{netProfit.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] text-slate-300 block font-medium">
                ({Number(profitPerKg) >= 0 ? '+' : ''}₹{profitPerKg} margin per kg)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
