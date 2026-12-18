import React, { useState } from 'react';
import { 
  LayoutDashboard, Truck, Handshake, Users, UserCheck, Car, 
  Warehouse, Receipt, Repeat, TrendingDown, ShieldAlert, BarChart3, 
  FileSpreadsheet, Lock, CheckCircle2, ArrowRight, Sparkles, Search, X
} from 'lucide-react';
import { systemModules } from '../data/modulesData';

const iconMap = {
  LayoutDashboard,
  Truck,
  Handshake,
  Users,
  UserCheck,
  Car,
  Warehouse,
  Receipt,
  Repeat,
  TrendingDown,
  ShieldAlert,
  BarChart3,
  FileSpreadsheet,
  Lock
};

export default function ModulesShowcase({ onOpenDemo }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState(null);

  const categories = [
    'All',
    'Core Logistics',
    'Procurement Network',
    'Financial Control',
    'Workforce & Compliance',
    'Advanced Operations',
    'Analytics & Oversight'
  ];

  const filteredModules = systemModules.filter((mod) => {
    const matchesCategory = activeCategory === 'All' || mod.category === activeCategory;
    const matchesSearch = mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mod.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mod.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="modules" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            14 Comprehensive System Modules
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            The Complete Operational Ecosystem for Poultry Trading.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            From rural farm sheds to city wholesale mandis and driver cab smartphones, Mr Chicken X covers every phase of the poultry trading lifecycle.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                    : 'bg-dark-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search features or modules..."
              className="w-full bg-dark-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => {
            const Icon = iconMap[module.icon] || LayoutDashboard;
            return (
              <div
                key={module.id}
                className="group p-6 rounded-2xl bg-dark-900/80 border border-slate-800/90 hover:border-brand-500/50 hover:bg-dark-900 transition-all duration-300 hover:shadow-glow flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Code & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center font-bold text-xs font-mono">
                        {module.code}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 tracking-wide uppercase">
                        {module.category}
                      </span>
                    </div>

                    <div className="p-2 rounded-xl bg-slate-800/80 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-xs text-brand-400 font-medium mt-0.5 mb-2.5">
                    {module.tagline}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {module.summary}
                  </p>

                  {/* Features Bullet List Preview */}
                  <div className="space-y-1.5 mb-5 pt-3 border-t border-slate-800/80">
                    {module.features.slice(0, 4).map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{f}</span>
                      </div>
                    ))}
                    {module.features.length > 4 && (
                      <div className="text-[11px] text-slate-500 font-medium pl-5">
                        +{module.features.length - 4} more specialized operations...
                      </div>
                    )}
                  </div>

                  {/* Business Benefit Box */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs">
                    <div className="text-brand-300 font-bold mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                      Business Benefit:
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      {module.businessBenefit}
                    </p>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Impact: <strong className="text-emerald-400">{module.stats.primary}</strong> {module.stats.label}
                  </span>
                  
                  <button
                    onClick={() => setSelectedModule(module)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-400 hover:text-brand-300 transition group-hover:translate-x-1"
                  >
                    <span>Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Full Module Inspection */}
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-md animate-fadeIn">
            <div className="bg-dark-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedModule(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/40 flex items-center justify-center font-bold text-base font-mono">
                  {selectedModule.code}
                </span>
                <div>
                  <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">
                    {selectedModule.category}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    {selectedModule.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                {selectedModule.summary}
              </p>

              {/* Complete Checklist */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Complete Operational Capabilities:
              </h4>
              <div className="space-y-2 mb-6">
                {selectedModule.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-2 rounded-lg bg-dark-950/60 border border-slate-800/80 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Standout Benefit */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-brand-600/10 via-orange-500/10 to-amber-500/5 border border-brand-500/30 mb-6">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider block mb-1">
                  Strategic Business Benefit
                </span>
                <p className="text-xs sm:text-sm text-white font-medium leading-relaxed">
                  {selectedModule.businessBenefit}
                </p>
              </div>

              {/* Footer CTA in modal */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <div className="text-xs text-slate-400">
                  Performance: <strong className="text-white">{selectedModule.stats.primary}</strong> {selectedModule.stats.label}
                </div>
                <button
                  onClick={() => {
                    setSelectedModule(null);
                    onOpenDemo();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition"
                >
                  Book Live Demo for {selectedModule.title}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
