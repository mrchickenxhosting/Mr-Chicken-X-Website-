import React from 'react';
import { 
  ShieldCheck, FileText, Eye, Sparkles, Zap, 
  Users, CheckCircle2, TrendingUp, ArrowRight 
} from 'lucide-react';

export default function BenefitsSection({ onOpenDemo }) {
  const benefits = [
    {
      num: "01",
      title: "Complete Business Control",
      desc: "Manage multiple procurement points, transit routes, driver crews, and wholesale retail sales from a single centralized command center.",
      icon: ShieldCheck
    },
    {
      num: "02",
      title: "Reduced Manual Work",
      desc: "Drastically reduce reliance on physical diaries, faded carbon slips, messy spreadsheets, and unending midnight phone check-ins.",
      icon: FileText
    },
    {
      num: "03",
      title: "Better Financial Visibility",
      desc: "Monitor live gross sales, trip expenses, farm purchase rates, and customer outstanding dues with real-time accuracy.",
      icon: Eye
    },
    {
      num: "04",
      title: "Operational Transparency",
      desc: "Maintain crystal-clear, audit-proof digital records of every single trip, employee log, broker lot, and financial transaction.",
      icon: Sparkles
    },
    {
      num: "05",
      title: "Faster Decision Making",
      desc: "Instant access to trip yield metrics and customer credit histories allows you to negotiate smarter farm rates and lock in profitable routes.",
      icon: Zap
    },
    {
      num: "06",
      title: "Improved Accountability",
      desc: "Role-Based Access Control assigns clear responsibilities and timestamps every entry, eliminating finger-pointing across employees.",
      icon: Users
    },
    {
      num: "07",
      title: "Reduced Human Errors",
      desc: "Structured automated workflows calculate tare deductions, price multiplications, and driver handovers with mathematical precision.",
      icon: CheckCircle2
    },
    {
      num: "08",
      title: "Business Scalability",
      desc: "Establish a resilient, organized operating framework that allows your poultry trading business to scale from 2 trucks to 50+ vehicles seamlessly.",
      icon: TrendingUp
    }
  ];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Transformational Impact
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Key Business Benefits of Mr Chicken X.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Engineered to turn operational chaos into predictable, scalable, and stress-free business growth.
          </p>
        </div>

        {/* 8 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.num}
                className="p-6 rounded-2xl bg-dark-900/80 border border-slate-800 hover:border-brand-500/40 transition-all duration-300 hover:shadow-glow flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xl font-black text-slate-600 group-hover:text-brand-400 transition-colors">
                      {b.num}
                    </span>
                    <div className="p-2 rounded-xl bg-slate-800/80 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {b.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 group-hover:text-brand-400 transition-colors">
                  <span>Verified Advantage</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
