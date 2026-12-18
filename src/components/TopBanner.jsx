import React, { useState } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

export default function TopBanner({ banner, onOpenDemo }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !banner || !banner.isActive) return null;

  return (
    <div className="relative bg-gradient-to-r from-orange-600 via-brand-500 to-amber-600 text-white text-xs sm:text-sm font-medium py-2.5 px-4 z-50 transition-all shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-1 justify-center sm:justify-start">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/20 text-white font-semibold text-[11px] uppercase tracking-wider backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3 h-3 text-amber-200 animate-spin" style={{ animationDuration: '4s' }} />
            {banner.badge || 'New Release'}
          </span>
          <span className="text-white/95 line-clamp-1">
            {banner.text || 'Experience automated driver-to-driver bird transfers & real-time credit control indicators.'}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenDemo}
            className="hidden md:inline-flex items-center gap-1 text-xs font-bold text-white hover:text-white/80 underline underline-offset-4 decoration-white/60 transition"
          >
            {banner.ctaText || 'Schedule Live Demo'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="text-white/80 hover:text-white p-1 rounded-md hover:bg-white/10 transition"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
