import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesGrid from './components/FeaturesGrid';
import CreditChecker from './components/CreditChecker';
import QuickCalculator from './components/QuickCalculator';
import RolesSimple from './components/RolesSimple';
import ContactAndWhatsApp from './components/ContactAndWhatsApp';
import FooterSimple from './components/FooterSimple';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from './config/contact';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mrchickenx-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('mrchickenx-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('mrchickenx-theme', 'light');
    }
  }, [isDark]);

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="min-h-screen bg-[#F0F2F5] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-brand-600 selection:text-white transition-colors duration-300">
      {/* Clean top navbar with dark/light toggle and Enquire Here CTA */}
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. Hero: Short & simple, clear software preview */}
        <Hero />

        {/* 2. Core Application Features */}
        <FeaturesGrid />

        {/* 3. Credit Risk Controller: Red / Orange / Green */}
        <CreditChecker />

        {/* 4. Quick Weighbridge Tare & Trip Profit Tool */}
        <QuickCalculator />

        {/* 5. Who Uses It: Owners, Managers, Drivers, Brokers, Lifters */}
        <RolesSimple />

        {/* 6. Contact Us with Direct WhatsApp & Phone */}
        <ContactAndWhatsApp />
      </main>

      {/* Clean Footer */}
      <FooterSimple />

      {/* Floating Enquire Here (WhatsApp) Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all duration-200 hover:scale-105 active:scale-95 ring-2 ring-white/80 dark:ring-slate-900/80"
          title="Enquire Here on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>Enquire Here</span>
        </a>
      </div>
    </div>
  );
}
