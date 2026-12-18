import React, { useState } from 'react';
import {
  MessageCircle,
  Truck,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ArrowDownRight,
  FileText,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/contact';

export default function Hero() {
  const [demoAction, setDemoAction] = useState('none');
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#F0F2F5] via-white to-[#F0F2F5] dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Subtle decorative background glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/10 dark:bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100/80 dark:bg-red-950/60 text-brand-700 dark:text-red-300 text-xs font-bold border border-red-200 dark:border-red-800/60">
              <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
              <span>Poultry Trading &amp; Fleet Management ERP</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Take Complete Control of Your{' '}
              <span className="text-brand-600 dark:text-brand-500">Poultry Business.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl font-medium">
              Manage trips, cage-by-cage farm lifting, drivers, brokers, RC documents, customer sales, day closure, and credit dues from one simple app.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enquire Here</span>
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-xl font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>Explore Features</span>
                <ArrowDownRight className="w-4 h-4 text-brand-600" />
              </a>
            </div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Cage-by-Cage Farm Lifting</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Broker Trip Portal</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
                <span>Day Close &amp; Expense Audit</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live ERP Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-fb-card dark:shadow-2xl overflow-hidden">
              {/* Card Header */}
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-red-950/80 text-brand-600 dark:text-red-400 flex items-center justify-center font-bold">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">Trip #TR-894</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        En Route
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Vehicle: MH-12-RN-4820 (Tata 407) • RC Verified
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                  /trips
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                {/* Weight Breakdown */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                      Gross Weight
                    </span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">4,200 kg</span>
                  </div>
                  <div className="border-x border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                      140 Cages Tare
                    </span>
                    <span className="text-sm font-black text-brand-600 dark:text-brand-400">-720 kg</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase block">
                      Net Bird Wt
                    </span>
                    <span className="text-sm font-black text-emerald-700 dark:text-emerald-400">3,480 kg</span>
                  </div>
                </div>

                {/* Farm, Broker & Driver info */}
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Driver (Delivery Partner):</span>
                    <strong className="text-slate-800 dark:text-slate-100">Ramesh Pawar (+91 98221 44012)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Farm &amp; Shed:</span>
                    <strong className="text-slate-800 dark:text-slate-100">Baramati Shed 4 (Venky&apos;s)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Broker Lot Contact:</span>
                    <strong className="text-slate-800 dark:text-slate-100">Irfan Bhai (Sup: +91 94230 11990)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Purchase Rate:</span>
                    <strong className="text-brand-600 dark:text-brand-400">₹94.50 / kg</strong>
                  </div>
                </div>

                {/* Customer Credit Status Pill */}
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-brand-600 dark:text-red-400 shrink-0" />
                    <span className="text-xs font-bold text-brand-900 dark:text-red-200">
                      Customer Credit Check: RED
                    </span>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-brand-600 text-white px-2 py-0.5 rounded">
                    Dispatch Locked
                  </span>
                </div>

                {/* Interactive Preview Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setDemoAction('lifting')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                      demoAction === 'lifting'
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>Farm Lifting (/lifting)</span>
                  </button>

                  <button
                    onClick={() => setDemoAction('sales')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                      demoAction === 'sales'
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Retail Sale (/chicken-sales)</span>
                  </button>
                </div>

                {/* Feedback Box */}
                {demoAction === 'lifting' && (
                  <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 text-xs border border-emerald-200 dark:border-emerald-800">
                    ✓ Cage #12 logged: 26 birds, 64.5 kg gross - 5.1 kg tare = 59.4 kg net. Ready for next cage!
                  </div>
                )}

                {demoAction === 'sales' && (
                  <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 text-xs border border-blue-200 dark:border-blue-800">
                    ✓ Sale to Star Fresh logged: 3,480 kg × ₹108/kg = ₹3,75,840. QR Delivery Challan generated.
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>Live ERP Preview</span>
                <span className="text-brand-600 dark:text-brand-400 font-bold">Real-Time Sync</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
