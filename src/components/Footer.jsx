import React from 'react';
import { Shield, Sparkles, ArrowUp, Heart, CheckCircle2 } from 'lucide-react';

export default function Footer({ onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-brand-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Disclaimer Banner - Crucial requirement from prompt */}
        <div className="p-4 sm:p-5 rounded-2xl bg-dark-900 border border-slate-800 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-500 shrink-0" />
            <span>
              <strong className="text-white">Enterprise Software Notice:</strong> Mr Chicken X is an enterprise software platform designed specifically for managing poultry trading and transportation operations. It is not an online poultry or retail meat shop.
            </span>
          </div>
          <span className="font-mono text-slate-500 shrink-0">B2B SaaS / ERP</span>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-orange-600 flex items-center justify-center font-extrabold text-white text-base shadow-lg shadow-orange-500/20">
                MC
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Mr Chicken <span className="text-brand-500 font-black">X</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-400 border border-brand-500/30 uppercase">
                  ERP
                </span>
              </div>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-4">
              The all-in-one Poultry Business Management & Trading ERP System. Simplifying procurement, trips, driver transfers, credit control, and financial settlements.
            </p>

            <div className="text-xs font-semibold text-brand-400 tracking-wide">
              "Your Poultry Business. Simplified."
            </div>
          </div>

          {/* Core Modules Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#modules" className="hover:text-white transition">Trip Management</a></li>
              <li><a href="#modules" className="hover:text-white transition">Broker Portal</a></li>
              <li><a href="#modules" className="hover:text-white transition">Driver & Fleet Ops</a></li>
              <li><a href="#modules" className="hover:text-white transition">Driver-to-Driver Sales</a></li>
              <li><a href="#credit-risk" className="hover:text-white transition">Credit Risk Control</a></li>
              <li><a href="#calculator" className="hover:text-white transition">Challan Calculator</a></li>
            </ul>
          </div>

          {/* Roles & Who We Serve */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Stakeholders
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#roles" className="hover:text-white transition">Business Owners</a></li>
              <li><a href="#roles" className="hover:text-white transition">Poultry Traders</a></li>
              <li><a href="#roles" className="hover:text-white transition">Operations Managers</a></li>
              <li><a href="#roles" className="hover:text-white transition">Commercial Drivers</a></li>
              <li><a href="#roles" className="hover:text-white transition">Procurement Brokers</a></li>
              <li><a href="#roles" className="hover:text-white transition">Catching Crews (Lifters)</a></li>
            </ul>
          </div>

          {/* Quick Actions & CMS */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              System Access
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={onOpenAdmin} className="text-brand-400 hover:text-brand-300 transition font-semibold">
                  Admin CMS Portal
                </button>
              </li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing Tiers</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">7-Step Workflow</a></li>
              <li><a href="#faq" className="hover:text-white transition">Help & FAQs</a></li>
              <li><a href="#contact" className="hover:text-white transition">Request a Demo</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Mr Chicken X Technologies Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="text-slate-400 hover:text-white transition"
            >
              CMS Dashboard
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-white transition"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
