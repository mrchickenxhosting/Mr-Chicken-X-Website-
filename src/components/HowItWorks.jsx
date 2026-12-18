import React from 'react';
import { 
  Building2, Users, CalendarPlus, Truck, Receipt, 
  Wallet, BarChart3, ArrowRight, CheckCircle2 
} from 'lucide-react';

export default function HowItWorks({ onOpenDemo }) {
  const steps = [
    {
      step: "01",
      title: "Register Your Business",
      desc: "Set up your company profile, multi-branch trading hubs, and default currency and billing structures.",
      icon: Building2
    },
    {
      step: "02",
      title: "Add Fleet, Crew & Network",
      desc: "Register commercial drivers, lifter crews, procurement brokers, trucks with RC details, and verified farm sheds.",
      icon: Users
    },
    {
      step: "03",
      title: "Create & Assign Trips",
      desc: "Dispatch trips with one tap. Match vehicle capacity to shed lot size and notify driver and broker instantly.",
      icon: CalendarPlus
    },
    {
      step: "04",
      title: "Procurement & Transit",
      desc: "Drivers record weighbridge gross and empty cage tare weights. Live GPS keeps you updated on transit progress.",
      icon: Truck
    },
    {
      step: "05",
      title: "Record Purchases & Sales",
      desc: "Generate digital delivery challans. Execute peer driver transfers or wholesale drop-offs without manual registers.",
      icon: Receipt
    },
    {
      step: "06",
      title: "Track Expenses & Credit",
      desc: "Log diesel bills, driver batta, and enforce automated Red-Orange-Green credit limits on wholesale customer balances.",
      icon: Wallet
    },
    {
      step: "07",
      title: "Analyze & Scale",
      desc: "Access daily profit ledgers, trip-wise margin reports, customer aging statements, and driver efficiency scorecards.",
      icon: BarChart3
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Seamless Operational Flow
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            How Mr Chicken X Works. In 7 Simple Steps.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            A frictionless digital lifecycle built around the natural daily cadence of poultry trading.
          </p>
        </div>

        {/* 7-Step Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            const isLast = idx === steps.length - 1;
            return (
              <div
                key={st.step}
                className={`p-6 rounded-2xl bg-dark-900/80 border border-slate-800 hover:border-brand-500/40 transition-all duration-300 relative group flex flex-col justify-between ${
                  isLast ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-brand-950/40 via-dark-900 to-dark-900 border-brand-500/40' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-black text-brand-400/90 group-hover:text-brand-300 transition-colors">
                      {st.step}
                    </span>
                    <div className="p-2 rounded-xl bg-slate-800/80 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {st.desc}
                  </p>
                </div>

                <div className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-300 flex items-center gap-1 transition-colors">
                  <span>Step {st.step} of 07</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-dark-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-white">
              Ready to modernize your poultry business workflow?
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Onboard your fleet and staff in under 48 hours with full data import support.
            </p>
          </div>
          <button
            onClick={onOpenDemo}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-bold text-xs shadow-lg shadow-orange-500/25 transition whitespace-nowrap"
          >
            Start Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
