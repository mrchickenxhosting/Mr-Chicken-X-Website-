import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle, Lock, Unlock, DollarSign, ArrowRight } from 'lucide-react';

export default function CreditControlSimulator({ onOpenDemo }) {
  const [creditLimit, setCreditLimit] = useState(300000); // 3 Lakhs default
  const [outstanding, setOutstanding] = useState(210000); // 2.1 Lakhs
  const [overdueDays, setOverdueDays] = useState(4);

  const utilization = Math.min(Math.round((outstanding / creditLimit) * 100), 100);

  // Risk calculation logic
  let riskStatus = 'GREEN';
  let badgeColor = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
  let bannerBg = 'from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-500/30';
  let statusText = 'SAFE CREDIT • DISPATCH AUTHORIZED';
  let statusDesc = 'Buyer is within safe credit parameters. Automated challan printing permitted without manager intervention.';

  if (utilization >= 90 || overdueDays > 10) {
    riskStatus = 'RED';
    badgeColor = 'bg-red-500/20 text-red-400 border-red-500/40';
    bannerBg = 'from-red-500/10 via-red-500/5 to-transparent border-red-500/30';
    statusText = 'HIGH RISK • AUTOMATED DISPATCH LOCKED';
    statusDesc = 'Credit ceiling breached or invoice overdue by >10 days. System locks driver delivery challan until payment is received.';
  } else if (utilization >= 75 || overdueDays > 6) {
    riskStatus = 'ORANGE';
    badgeColor = 'bg-amber-500/20 text-amber-400 border-amber-500/40';
    bannerBg = 'from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/30';
    statusText = 'WARNING • MANAGER APPROVAL REQUIRED';
    statusDesc = 'Buyer approaching 75%+ credit utilization. System sends WhatsApp payment reminder and requests manager sign-off.';
  }

  return (
    <section id="credit-risk" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldAlert className="w-3.5 h-3.5" />
            Credit Health & Risk Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Stop Bad Debts Before the Truck Leaves the Yard.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Poultry trading operates on tight margins. Uncontrolled customer credit can destroy a month of profits in a single week. Mr Chicken X uses automated Red, Orange, and Green indicators to safeguard your cash flow.
          </p>
        </div>

        {/* Interactive Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-6 bg-dark-900/90 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Live Credit Risk Simulator
              </span>
              <span className="text-[11px] text-brand-400 font-semibold bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/30">
                Test Customer Status
              </span>
            </div>

            {/* Slider 1: Credit Limit */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold">Assigned Credit Limit:</span>
                <span className="text-white font-mono font-bold text-sm">
                  ₹{creditLimit.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="1000000"
                step="25000"
                value={creditLimit}
                onChange={(e) => setCreditLimit(Number(e.target.value))}
                className="w-full accent-brand-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹50,000</span>
                <span>₹5,00,000</span>
                <span>₹10,00,000</span>
              </div>
            </div>

            {/* Slider 2: Current Outstanding Balance */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold">Current Unpaid Balance:</span>
                <span className="text-brand-400 font-mono font-bold text-sm">
                  ₹{outstanding.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={Math.max(creditLimit * 1.3, 100000)}
                step="10000"
                value={outstanding}
                onChange={(e) => setOutstanding(Number(e.target.value))}
                className="w-full accent-brand-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>₹0</span>
                <span>Utilized: {utilization}%</span>
                <span>Exceeding Limit</span>
              </div>
            </div>

            {/* Slider 3: Aging Overdue Days */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold">Payment Aging (Days Overdue):</span>
                <span className="text-amber-400 font-mono font-bold text-sm">
                  {overdueDays} Days Past Due
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                step="1"
                value={overdueDays}
                onChange={(e) => setOverdueDays(Number(e.target.value))}
                className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 Days (Current)</span>
                <span>7 Days (Warning)</span>
                <span>25 Days (Severe)</span>
              </div>
            </div>

            {/* Tri-Color Key Badges */}
            <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                GREEN: &lt;75%
              </div>
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
                ORANGE: 75-90%
              </div>
              <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-bold">
                RED: &gt;90% / &gt;10d
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Status Feedback & Dispatch Action */}
          <div className="lg:col-span-6 space-y-4">
            
            <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${bannerBg} bg-dark-900 border transition-all duration-300 shadow-card-dark`}>
              
              {/* Header Status */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                  Live Dispatch Assessment
                </span>
                <div className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border flex items-center gap-1.5 ${badgeColor}`}>
                  {riskStatus === 'RED' && <ShieldAlert className="w-4 h-4 animate-bounce" />}
                  {riskStatus === 'ORANGE' && <AlertTriangle className="w-4 h-4" />}
                  {riskStatus === 'GREEN' && <ShieldCheck className="w-4 h-4" />}
                  <span>{riskStatus} TIER</span>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white mb-2 tracking-tight">
                {statusText}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                {statusDesc}
              </p>

              {/* Progress Utilization Bar */}
              <div className="space-y-1.5 mb-6">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>Credit Ceiling Consumption</span>
                  <span className="font-mono">{utilization}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      riskStatus === 'RED'
                        ? 'bg-red-500'
                        : riskStatus === 'ORANGE'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(utilization, 100)}%` }}
                  />
                </div>
              </div>

              {/* Enforcement Action Box */}
              <div className="p-4 rounded-2xl bg-dark-950/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Driver Mobile App Action:</span>
                  <span className={`font-bold flex items-center gap-1 ${
                    riskStatus === 'RED' ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    {riskStatus === 'RED' ? (
                      <>
                        <Lock className="w-3.5 h-3.5" /> Delivery Button Disabled
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" /> Challan Generation Ready
                      </>
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
                  <span className="text-slate-400">Automated Notification:</span>
                  <span className="text-slate-200">
                    {riskStatus === 'RED' && "SMS & WhatsApp Payment Notice Dispatched"}
                    {riskStatus === 'ORANGE' && "Soft Aging Alert Sent to Buyer"}
                    {riskStatus === 'GREEN' && "Account in Good Standing"}
                  </span>
                </div>
              </div>

            </div>

            {/* Strategic Callout */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Average poultry trader recovers <strong>₹3,50,000+</strong> in working capital in the first 60 days.
              </span>
              <button
                onClick={onOpenDemo}
                className="text-brand-400 hover:text-brand-300 font-bold flex items-center gap-1 shrink-0 ml-3"
              >
                <span>Protect Capital</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
