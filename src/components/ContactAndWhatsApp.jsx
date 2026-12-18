import React, { useState } from 'react';
import { MessageCircle, Phone, Send, Clock, AlertCircle } from 'lucide-react';
import { DISPLAY_PHONE, TEL_HREF, getWhatsAppUrl } from '../config/contact';

export default function ContactAndWhatsApp() {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    mobile: '',
    fleetSize: '4-10 Vehicles',
    message: '',
  });
  const [error, setError] = useState('');

  const whatsappUrl = getWhatsAppUrl();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim() || !formData.mobile.trim()) {
      setError('Please provide your name and mobile number.');
      return;
    }

    const composedMessage = [
      `Hi Mr Chicken X Team,`,
      `Name: ${formData.fullName.trim()}`,
      formData.businessName.trim() ? `Business: ${formData.businessName.trim()}` : null,
      `Phone: ${formData.mobile.trim()}`,
      `Fleet Size: ${formData.fleetSize}`,
      formData.message.trim() ? `Enquiry: ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(getWhatsAppUrl(composedMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-3.5 py-1 rounded-full border border-red-200 dark:border-red-800/60">
            Contact Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            Talk to Our Poultry Technology Team.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            Reach out directly on WhatsApp or call us for pricing, onboarding, and software details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct WhatsApp Card & Helpline */}
          <div className="md:col-span-5 space-y-4">
            <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 p-6 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-600/30">
                <MessageCircle className="w-7 h-7 fill-white" />
              </div>

              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/70 px-2.5 py-0.5 rounded">
                Fastest Response
              </span>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                Enquire on WhatsApp
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 mb-4 leading-relaxed">
                Connect with our team directly for product details, onboarding support, and custom fleet setup.
              </p>

              {/* Direct WhatsApp Number */}
              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-200 dark:border-emerald-800 mb-4">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">
                  Official WhatsApp Number
                </span>
                <span className="text-lg font-black text-slate-900 dark:text-white font-mono tracking-tight">
                  {DISPLAY_PHONE}
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enquire Here</span>
              </a>
            </div>

            {/* Helpline / Phone Info */}
            <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-2">
              <a
                href={TEL_HREF}
                className="flex items-center gap-2 text-slate-800 dark:text-white font-bold hover:text-brand-600 dark:hover:text-brand-400 transition"
              >
                <Phone className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                <span>Call Us: {DISPLAY_PHONE}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                <span>Support Hours: Monday – Saturday (8:00 AM – 9:00 PM)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Contact Form -> WhatsApp */}
          <div className="md:col-span-7 bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-fb-card dark:shadow-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Send Us Your Enquiry
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Fill in your details and send your message directly to our WhatsApp desk.
                </p>
              </div>

              {error && (
                <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/60 text-brand-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rameshwar Choudhary"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Business / Firm Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Broiler Traders"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 96010 XXXXX"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Daily Vehicles / Fleet Size
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['1-3 Vehicles', '4-10 Vehicles', '11-25 Vehicles', '25+ Vehicles'].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setFormData({ ...formData, fleetSize: s })}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition ${
                        formData.fleetSize === s
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Your Message / Requirements
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Need help tracking driver cage counts and customer credit dues..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition flex items-center justify-center gap-2 active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enquire Here via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
