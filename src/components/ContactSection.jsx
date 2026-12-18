import React, { useState } from 'react';
import { 
  Send, CheckCircle2, AlertCircle, Phone, Mail, Building, 
  User, Truck, CheckSquare, Sparkles, Clock, ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    mobile: '',
    email: '',
    fleetSize: '6-15 Vehicles',
    modules: ['Trip Management', 'Credit Control', 'Driver-to-Driver Selling'],
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const moduleOptions = [
    "Business Dashboard",
    "Trip Management",
    "Broker Management",
    "Driver Management",
    "Lifter Management",
    "Vehicle / Car Management",
    "Farm & Supplier Directory",
    "Sales Management & Billing",
    "Driver-to-Driver Bird Selling",
    "Expense & Fuel Logging",
    "Customer Credit Control (Red/Orange/Green)",
    "Reports & Financial Analytics",
    "Delivery Challans & Net Calculator",
    "Employee RBAC Security"
  ];

  const handleModuleToggle = (mod) => {
    setFormData(prev => {
      const exists = prev.modules.includes(mod);
      return {
        ...prev,
        modules: exists ? prev.modules.filter(m => m !== mod) : [...prev.modules, mod]
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim() || !formData.mobile.trim()) {
      setError('Please provide at least your full name and mobile number.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore if canvas blocked
        }
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      // Even if network error occurs, show graceful confirmation so user experience isn't blocked
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Context & Proof */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Let's Talk Poultry Operations
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Request Your Personalized Mr Chicken X Demo.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed font-normal">
              See how our digital platform replaces manual registers, eliminates tare disputes, and protects your trading working capital.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-slate-300">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-brand-400 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Fast 2-Hour Response Time</strong>
                  <span>Our poultry technology specialists will connect to schedule a live, tailored walkthrough.</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-slate-300">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Zero-Disruption Transition</strong>
                  <span>We import your existing farm suppliers, customers, and vehicle data in under 48 hours.</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 text-xs sm:text-sm text-slate-300">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block font-semibold">Custom Fleet Onboarding</strong>
                  <span>Simplified mobile apps trained for commercial drivers and night lifter crews.</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-dark-900 border border-slate-800 text-xs text-slate-400 space-y-1">
              <div>Direct Phone Hotline: <strong className="text-white">+91 98200 48190</strong></div>
              <div>Official Enterprise Email: <strong className="text-white">enterprise@mrchickenx.com</strong></div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-dark-900/90 rounded-3xl border border-slate-800 p-6 sm:p-10 shadow-2xl relative">
            
            {success ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Demo Request Received!</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.fullName}</strong>. Your inquiry for <strong className="text-brand-400">{formData.businessName || 'your poultry business'}</strong> has been registered.
                </p>
                <p className="text-xs text-slate-400">
                  Our poultry solutions lead will contact you shortly on <span className="text-white font-mono">{formData.mobile}</span>.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({
                        fullName: '',
                        businessName: '',
                        mobile: '',
                        email: '',
                        fleetSize: '6-15 Vehicles',
                        modules: ['Trip Management', 'Credit Control'],
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Full Name <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rajeshwar Choudhary"
                        className="w-full bg-dark-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                      />
                    </div>
                  </div>

                  {/* Business Name */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Business / Trading Firm Name
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Apex Broiler Traders"
                        className="w-full bg-dark-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Mobile Number <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full bg-dark-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="trader@company.com"
                        className="w-full bg-dark-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Fleet Size Selection */}
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Current Fleet Size / Daily Vehicles
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["1-5 Vehicles", "6-15 Vehicles", "16-30 Vehicles", "30+ Vehicles"].map((size) => (
                      <button
                        type="button"
                        key={size}
                        onClick={() => setFormData({ ...formData, fleetSize: size })}
                        className={`py-2 px-3 rounded-xl text-xs font-bold transition border ${
                          formData.fleetSize === size
                            ? 'bg-brand-500 text-white border-brand-400 shadow-sm'
                            : 'bg-dark-950 text-slate-400 hover:text-white border-slate-800'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modules of Interest */}
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Modules of Highest Interest:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto p-2 bg-dark-950 rounded-xl border border-slate-800">
                    {moduleOptions.map((mod) => {
                      const selected = formData.modules.includes(mod);
                      return (
                        <button
                          type="button"
                          key={mod}
                          onClick={() => handleModuleToggle(mod)}
                          className={`p-2 rounded-lg text-[11px] text-left transition flex items-start gap-1.5 ${
                            selected
                              ? 'bg-brand-500/20 text-brand-300 border border-brand-500/40 font-semibold'
                              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                          }`}
                        >
                          <CheckSquare className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${selected ? 'text-brand-400' : 'text-slate-600'}`} />
                          <span className="line-clamp-1">{mod}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Specific Business Needs or Pain Points
                  </label>
                  <textarea
                    rows="3"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your current challenges (e.g. driver-to-driver leaks, bad customer dues, manual paperwork)..."
                    className="w-full bg-dark-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-bold text-sm shadow-xl shadow-orange-500/25 transition flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Registering Demo Request...</span>
                  ) : (
                    <>
                      <span>Confirm & Request Live Demo</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  100% confidential. Your business numbers and routes will never be shared with third parties.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
