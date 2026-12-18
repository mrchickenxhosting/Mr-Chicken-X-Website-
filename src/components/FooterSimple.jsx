import React from 'react';
import { MessageCircle, Shield, Phone } from 'lucide-react';
import { DISPLAY_PHONE, TEL_HREF, getWhatsAppUrl } from '../config/contact';

export default function FooterSimple() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Software Notice Bar */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200">Software Disclaimer:</strong> Mr Chicken X is an enterprise ERP management software for poultry trading and transportation businesses. It is not an online chicken shop or meat store.
            </span>
          </div>
        </div>

        {/* Links and Actions */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1 flex items-center justify-center">
              <img src="/logo.png" alt="Mr Chicken X" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">Mr Chicken X ERP</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Poultry Trading Operations System
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
            <a href="#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              Features
            </a>
            <a href="#credit" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              Credit Control
            </a>
            <a href="#calculator" className="hover:text-brand-600 dark:hover:text-brand-400 transition">
              Tare Calculator
            </a>
            <a href={TEL_HREF} className="hover:text-brand-600 dark:hover:text-brand-400 flex items-center gap-1 transition">
              <Phone className="w-3.5 h-3.5" />
              <span>{DISPLAY_PHONE}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 flex items-center gap-1.5 font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Enquire Here</span>
            </a>
          </div>

          <span className="text-slate-400 dark:text-slate-500 text-[11px]">
            © {new Date().getFullYear()} Mr Chicken X
          </span>
        </div>
      </div>
    </footer>
  );
}
