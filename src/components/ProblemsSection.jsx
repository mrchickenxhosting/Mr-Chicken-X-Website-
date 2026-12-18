import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight, Zap, RefreshCw, Layers } from 'lucide-react';
import { industryProblems } from '../data/problemsData';

export default function ProblemsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <section id="problems" className="py-20 md:py-28 bg-dark-900/60 relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <AlertCircle className="w-3.5 h-3.5" />
            The High Cost of Manual Operations
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            12 Industry Challenges Poultry Traders Face Every Single Day.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Managing poultry trading with registers, diaries, WhatsApp chats, and paper slips leaks money at every touchpoint. Here is how Mr Chicken X transforms chaotic routines into controlled digital workflows.
          </p>

          <div className="mt-6 inline-block p-1 bg-dark-950 rounded-2xl border border-brand-500/30">
            <div className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600/20 via-orange-500/20 to-amber-500/10 text-brand-300 font-bold text-sm sm:text-base flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Our Solution: One platform. Every operation. Complete business visibility.</span>
            </div>
          </div>
        </div>

        {/* 12 Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industryProblems.map((item) => (
            <div
              key={item.num}
              className="group p-6 rounded-2xl bg-dark-950/80 border border-slate-800 hover:border-brand-500/40 transition-all duration-300 hover:shadow-glow flex flex-col justify-between"
            >
              <div>
                {/* Number & Problem Title */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="font-mono text-2xl font-black text-slate-700 group-hover:text-brand-500/80 transition-colors">
                    {item.num}
                  </span>
                  <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                  {item.problem}
                </h3>

                {/* Old Way Callout */}
                <div className="mb-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="text-red-400 font-semibold mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    Traditional Manual Pain:
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {item.oldWay}
                  </p>
                </div>

                {/* Mr Chicken X Solution */}
                <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs">
                  <div className="text-emerald-400 font-semibold mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Mr Chicken X Solution:
                  </div>
                  <p className="text-slate-300 leading-relaxed font-medium">
                    {item.solution}
                  </p>
                </div>
              </div>

              {/* Bottom Result Pill */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-brand-400 font-semibold">
                <span>Result: {item.benefit}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
