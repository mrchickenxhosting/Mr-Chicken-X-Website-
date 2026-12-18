import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert, Lock, Check } from 'lucide-react';

export default function CreditChecker() {
  const [selectedScenario, setSelectedScenario] = useState('red');

  const scenarios = {
    green: {
      status: 'GREEN',
      customer: 'Tanaji Chicken Center (Hadapsar)',
      balance: '₹45,000',
      limit: '₹2,50,000',
      used: '18%',
      action: 'DELIVERY APPROVED',
      desc: 'Healthy customer account. Driver can generate delivery challan and unload birds instantly.',
      badgeColor:
        'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700',
      borderColor: 'border-emerald-300 dark:border-emerald-700',
    },
    orange: {
      status: 'ORANGE',
      customer: 'Star Broiler Wholesale (Kalyan)',
      balance: '₹2,10,000',
      limit: '₹2,50,000',
      used: '84%',
      action: 'WARNING - PAYMENT DUE',
      desc: 'Customer reached 84% of credit limit. System alerts manager and sends soft payment reminder via WhatsApp.',
      badgeColor:
        'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700',
      borderColor: 'border-amber-300 dark:border-amber-700',
    },
    red: {
      status: 'RED',
      customer: 'Royal Chicken Retails (5 Outlets)',
      balance: '₹3,20,000',
      limit: '₹2,50,000',
      used: '128% (OVER LIMIT)',
      action: 'DISPATCH LOCKED - NO DELIVERY',
      desc: 'Credit limit breached and bills overdue by 12 days. Driver mobile app disables delivery button until owner overrides.',
      badgeColor:
        'bg-red-100 dark:bg-red-950/70 text-brand-800 dark:text-red-300 border-red-300 dark:border-red-700',
      borderColor: 'border-brand-500 dark:border-brand-500',
    },
  };

  const curr = scenarios[selectedScenario];

  return (
    <section id="credit" className="py-16 md:py-24 bg-[#F0F2F5] dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-red-400 bg-red-100 dark:bg-red-950/60 px-3.5 py-1 rounded-full border border-red-200 dark:border-red-800/60">
            Credit Risk Control
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            Never Lose Money to Bad Debts Again.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            Mr Chicken X marks every retail customer with Red, Orange, or Green indicators.
          </p>
        </div>

        {/* Interactive Scenario Buttons */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-6">
          <button
            onClick={() => setSelectedScenario('green')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedScenario === 'green'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Green (Safe)</span>
          </button>

          <button
            onClick={() => setSelectedScenario('orange')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedScenario === 'orange'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Orange (Near Limit)</span>
          </button>

          <button
            onClick={() => setSelectedScenario('red')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedScenario === 'red'
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Red (Locked)</span>
          </button>
        </div>

        {/* Result Card */}
        <div
          className={`bg-white dark:bg-slate-900 rounded-2xl border-2 ${curr.borderColor} shadow-fb-card dark:shadow-2xl p-6 transition-all duration-300`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Customer Account
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {curr.customer}
              </h3>
            </div>

            <div
              className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border flex items-center gap-1.5 self-start sm:self-auto ${curr.badgeColor}`}
            >
              {selectedScenario === 'red' && <Lock className="w-3.5 h-3.5" />}
              {selectedScenario === 'green' && <Check className="w-3.5 h-3.5" />}
              <span>{curr.status} STATUS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 text-center">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">
                Current Balance
              </span>
              <span className="text-base font-black text-slate-900 dark:text-white">
                {curr.balance}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">
                Credit Limit
              </span>
              <span className="text-base font-black text-slate-900 dark:text-white">
                {curr.limit}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">
                Credit Used
              </span>
              <span
                className={`text-base font-black ${
                  selectedScenario === 'red'
                    ? 'text-brand-600 dark:text-red-400'
                    : 'text-slate-900 dark:text-white'
                }`}
              >
                {curr.used}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs">
            <div className="font-bold text-slate-900 dark:text-white mb-0.5 flex items-center gap-1.5 flex-wrap">
              <span>Driver Action:</span>
              <strong
                className={
                  selectedScenario === 'red'
                    ? 'text-brand-600 dark:text-red-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }
              >
                {curr.action}
              </strong>
            </div>
            <p className="text-slate-600 dark:text-slate-300">{curr.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
