import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export default function PricingSection({ onOpenDemo }) {
  const [annualBilling, setAnnualBilling] = useState(true);

  const plans = [
    {
      name: "Starter Trader",
      badge: "Small Fleet",
      desc: "For growing independent traders running 1 to 3 transport vehicles.",
      priceMonthly: 4999,
      priceAnnual: 3999,
      features: [
        "Up to 3 Registered Vehicles",
        "Trip Management & Dispatch",
        "Driver Registration & Profiles",
        "Weighbridge Tare & Net Calculator",
        "Basic Customer Ledger & Sales Bills",
        "Standard Mobile Access for Drivers",
        "Email & In-App Helpdesk"
      ],
      popular: false
    },
    {
      name: "Growth ERP",
      badge: "Most Popular",
      desc: "The complete 14-module operational suite for established commercial traders.",
      priceMonthly: 12999,
      priceAnnual: 9999,
      features: [
        "Up to 15 Registered Vehicles",
        "All 14 System Modules Included",
        "Driver-to-Driver Bird Transfer System",
        "Red / Orange / Green Credit Control",
        "Dedicated Broker Portal & Lot Acceptance",
        "Fuel & Trip Expense Tracking with OCR",
        "Role-Based Access (Manager, Driver, Lifter)",
        "Automated WhatsApp Notifications & Reports",
        "Priority 24/7 Field Support"
      ],
      popular: true
    },
    {
      name: "Enterprise Fleet",
      badge: "Consortium & Logistics",
      desc: "For high-volume poultry consortiums, integrators, and interstate fleets.",
      priceMonthly: 29999,
      priceAnnual: 23999,
      features: [
        "Unlimited Vehicles & Farm Networks",
        "Multi-Branch & Multi-Company Ledger",
        "Custom ERP Integrations & API Access",
        "Custom GPS Hardware Telematics Sync",
        "Dedicated Account & Deployment Manager",
        "On-Site Field Driver & Manager Training",
        "99.9% Uptime Guarantee & Custom SLA"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 relative bg-dark-900/60 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Transparent Investment
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Simple, Value-Driven Pricing for Serious Poultry Traders.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            One bad debt prevented or one fuel leakage plugged pays for an entire year of Mr Chicken X.
          </p>

          {/* Billing Switcher */}
          <div className="mt-8 inline-flex items-center gap-3 p-1 rounded-full bg-dark-950 border border-slate-800">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                !annualBilling ? 'bg-brand-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                annualBilling ? 'bg-brand-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 font-extrabold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((p, idx) => {
            const price = annualBilling ? p.priceAnnual : p.priceMonthly;
            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  p.popular
                    ? 'bg-gradient-to-b from-dark-900 to-dark-950 border-2 border-brand-500 shadow-glow-lg scale-105 z-10'
                    : 'bg-dark-950/80 border border-slate-800'
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-600 to-orange-500 text-white text-[11px] font-extrabold uppercase tracking-widest shadow-md">
                    Recommended for Traders
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{p.name}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {p.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-6">{p.desc}</p>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-sm font-semibold text-slate-400">₹</span>
                    <span className="text-4xl font-extrabold text-white tracking-tight">
                      {price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-400">/ month</span>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-slate-800 mb-8">
                    {p.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenDemo}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                    p.popular
                      ? 'bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white shadow-lg shadow-orange-500/25'
                      : 'bg-dark-900 hover:bg-slate-800 text-white border border-slate-700'
                  }`}
                >
                  <span>Select {p.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
