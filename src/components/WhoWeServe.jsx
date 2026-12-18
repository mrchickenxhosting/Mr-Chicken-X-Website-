import React from 'react';
import { ShoppingBag, Building, Building2, Truck, UserCheck, ArrowRight, Check } from 'lucide-react';

export default function WhoWeServe({ onOpenDemo }) {
  const audiences = [
    {
      title: "Poultry Traders",
      tagline: "High-volume live bird procurement & daily mandi wholesale",
      desc: "Ideal for individual traders buying from regional integrator farms and distributing to city retailers. Protect your margins with live tare weight deductions and instantaneous billing.",
      points: [
        "Rapid weighbridge & cage tare calculations",
        "Automated wholesale pricing & billing",
        "Customer outstanding balance & credit flags"
      ],
      icon: ShoppingBag
    },
    {
      title: "Poultry Business Owners",
      tagline: "Enterprise founders seeking complete operational autonomy",
      desc: "Designed for business owners managing multi-truck fleets, multiple warehouses, and regional branches. Step away from manual registers and monitor net business health from anywhere.",
      points: [
        "Consolidated daily P&L and gross margin visibility",
        "Multi-branch financial oversight & banking records",
        "Eliminate cash pilferage and employee friction"
      ],
      icon: Building
    },
    {
      title: "Poultry Trading Companies",
      tagline: "Large consortiums with multi-state broker networks",
      desc: "Engineered for institutional trading firms coordinating complex procurement pipelines with dozens of brokers, contracted logistics, and inter-state tax documentation.",
      points: [
        "Broker portal with lot and supervisor verification",
        "Multi-tier role access & audit logs",
        "Comprehensive GST & audit-ready ledger exports"
      ],
      icon: Building2
    },
    {
      title: "Poultry Transportation Fleets",
      tagline: "Specialized live-bird logistics and truck operators",
      desc: "For commercial logistics companies dedicated to live bird transit. Track vehicle utilization, driver batta, fuel consumption per trip, and transit mortality.",
      points: [
        "Vehicle RC, fitness, permit & insurance tracking",
        "Trip diesel logging & fuel receipt audits",
        "Driver-to-driver peer stock transfer verification"
      ],
      icon: Truck
    },
    {
      title: "Managers & Operational Teams",
      tagline: "Field supervisors running daily loading & dispatch",
      desc: "Give your yard managers and route supervisors the digital tools needed to dispatch morning trips on time and eliminate chaotic midnight phone calls.",
      points: [
        "Driver and lifter shift assignment rosters",
        "Real-time trip departure and arrival alerts",
        "Automated expense authorization workflows"
      ],
      icon: UserCheck
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-dark-900/60 relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Specialized Industry Focus
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Built Exclusively for the Poultry Trading Ecosystem.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Unlike generic accounting software, Mr Chicken X is purpose-built to address the physical realities of live bird transit, cage tare deductions, and cash-velocity mandi sales.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((aud, i) => {
            const Icon = aud.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-dark-950/80 border border-slate-800 hover:border-brand-500/40 transition-all duration-300 hover:shadow-glow flex flex-col justify-between group"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-slate-900 text-brand-400 border border-slate-800 mb-4 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-brand-300 transition-colors">
                    {aud.title}
                  </h3>
                  <p className="text-xs font-medium text-brand-400 mb-3">
                    {aud.tagline}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {aud.desc}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-slate-800/80 mb-6">
                    {aud.points.map((pt, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="w-full py-2.5 rounded-xl bg-dark-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 transition flex items-center justify-center gap-1.5"
                >
                  <span>Learn How We Serve {aud.title}</span>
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
