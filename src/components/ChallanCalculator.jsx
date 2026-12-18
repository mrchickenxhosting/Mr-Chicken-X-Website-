import React, { useState } from 'react';
import { Calculator, Scale, Fuel, TrendingUp, CheckCircle, ArrowRight, Printer, RefreshCw } from 'lucide-react';

export default function ChallanCalculator({ onOpenDemo }) {
  const [birds, setBirds] = useState(1650);
  const [grossWeight, setGrossWeight] = useState(4200);
  const [tareWeight, setTareWeight] = useState(720);
  const [purchaseRate, setPurchaseRate] = useState(94);
  const [tripExpense, setTripExpense] = useState(5500);
  const [salesRate, setSalesRate] = useState(108);

  const netWeight = Math.max(grossWeight - tareWeight, 0);
  const avgBirdWeight = birds > 0 ? (netWeight / birds).toFixed(2) : 0;
  
  const farmPurchaseCost = Math.round(netWeight * purchaseRate);
  const totalCost = farmPurchaseCost + tripExpense;
  const landedCostPerKg = netWeight > 0 ? (totalCost / netWeight).toFixed(2) : 0;

  const totalSalesRevenue = Math.round(netWeight * salesRate);
  const netTripProfit = totalSalesRevenue - totalCost;
  const netProfitPerKg = netWeight > 0 ? (netTripProfit / netWeight).toFixed(2) : 0;
  const marginPercent = totalSalesRevenue > 0 ? ((netTripProfit / totalSalesRevenue) * 100).toFixed(1) : 0;

  const handleReset = () => {
    setBirds(1650);
    setGrossWeight(4200);
    setTareWeight(720);
    setPurchaseRate(94);
    setTripExpense(5500);
    setSalesRate(108);
  };

  return (
    <section id="calculator" className="py-20 md:py-28 bg-dark-900/60 relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Precision Financial Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Delivery Challan & True Trip Margin Calculator.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Eliminate roadside math errors and tare disputes. Test how Mr Chicken X instantly deduces cage weights, calculates landed cost per kilogram, and locks in trip profitability.
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 bg-dark-950/90 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                1. Trip Loading & Procurement Parameters
              </span>
              <button
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Defaults</span>
              </button>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Bird Count (Total Loaded)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={birds}
                    onChange={(e) => setBirds(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">Birds</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Gross Weighbridge Weight
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={grossWeight}
                    onChange={(e) => setGrossWeight(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">kg</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Empty Cage Tare Weight
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={tareWeight}
                    onChange={(e) => setTareWeight(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">kg tare</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Farm Purchase Rate
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={purchaseRate}
                    onChange={(e) => setPurchaseRate(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-amber-400 font-medium">₹ / kg</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Trip Operational Cost (Fuel + Batta)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={tripExpense}
                    onChange={(e) => setTripExpense(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">₹ Total</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-300 block mb-1.5">
                  Wholesale Mandi Sales Rate
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={salesRate}
                    onChange={(e) => setSalesRate(Number(e.target.value))}
                    className="w-full bg-dark-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm font-bold text-emerald-400 focus:outline-none focus:border-brand-500 transition"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-400 font-medium">₹ / kg</span>
                </div>
              </div>
            </div>

            {/* Live Net Weight Banner */}
            <div className="p-4 rounded-2xl bg-dark-900 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Computed Net Bird Weight:</span>
                <span className="text-xl font-black text-white font-mono">{netWeight.toLocaleString()} kg</span>
              </div>
              <div className="h-8 w-px bg-slate-800 hidden sm:block" />
              <div>
                <span className="text-slate-400 block">Average Weight / Bird:</span>
                <span className="text-xl font-black text-brand-400 font-mono">{avgBirdWeight} kg/bird</span>
              </div>
              <div className="h-8 w-px bg-slate-800 hidden sm:block" />
              <div>
                <span className="text-slate-400 block">Tare Deduction:</span>
                <span className="text-xs font-bold text-slate-300">-{tareWeight} kg cages</span>
              </div>
            </div>

          </div>

          {/* Right Column: Instant Digital Challan Summary */}
          <div className="lg:col-span-5 bg-gradient-to-b from-dark-900 to-dark-950 rounded-3xl border border-brand-500/30 p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-wider flex items-center gap-1.5">
                <Printer className="w-3.5 h-3.5" />
                Digital Challan Settlement
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                Auto-Generated
              </span>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-3.5 py-4 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Farm Batch Purchase Cost:</span>
                <span className="font-mono font-bold text-white">₹{farmPurchaseCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Trip Expenses (Diesel & Toll):</span>
                <span className="font-mono font-bold text-amber-400">+₹{tripExpense.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800/80 font-medium">
                <span>True Landed Cost per Kg:</span>
                <span className="font-mono font-bold text-white">₹{landedCostPerKg} / kg</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Total Wholesale Revenue:</span>
                <span className="font-mono font-bold text-emerald-400">₹{totalSalesRevenue.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Big Net Profit Card */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 my-4 text-center">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                Net Profit On This Single Trip
              </span>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono tracking-tight">
                +₹{netTripProfit.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-slate-300 font-medium mt-1">
                Margin: <strong className="text-white">+{netProfitPerKg} ₹/kg</strong> ({marginPercent}% Net Return)
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center leading-relaxed mb-5">
              Mr Chicken X generates this challan instantly on the driver's phone with a single tap, eliminating all disputes with farmers and buyers.
            </p>

            <button
              onClick={onOpenDemo}
              className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-orange-500/25 transition flex items-center justify-center gap-2"
            >
              <span>Automate Your Challans</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
