import React, { useState, useEffect } from 'react';
import { 
  X, Settings, MessageSquare, Megaphone, HelpCircle, 
  Quote, BarChart, Check, Trash2, Plus, RefreshCw, Eye, ShieldCheck, AlertCircle 
} from 'lucide-react';

export default function AdminCMSModal({ isOpen, onClose, onRefreshContent }) {
  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' | 'banner' | 'faqs' | 'testimonials'
  const [inquiries, setInquiries] = useState([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  
  // Banner state
  const [bannerForm, setBannerForm] = useState({
    isActive: true,
    badge: 'New Release v2.4',
    text: 'Experience automated driver-to-driver bird transfers & real-time credit control indicators.',
    ctaText: 'Schedule Live Demo',
    ctaLink: '#contact'
  });

  // FAQs state
  const [faqs, setFaqs] = useState([]);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'Operations' });

  // Testimonials state
  const [testimonials, setTestimonials] = useState([]);
  const [newTest, setNewTest] = useState({ name: '', role: '', company: '', quote: '', rating: 5 });

  const [notification, setNotification] = useState('');

  // Fetch initial data
  useEffect(() => {
    if (isOpen) {
      loadInquiries();
      loadCmsData();
    }
  }, [isOpen]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const loadInquiries = async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('http://localhost:5000/api/inquiries');
      const data = await res.json();
      if (data.success) {
        setInquiries(data.inquiries || []);
      }
    } catch (e) {
      console.error('Error fetching inquiries:', e);
    } finally {
      setLoadingInquiries(false);
    }
  };

  const loadCmsData = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cms/content');
      const data = await res.json();
      if (data.success) {
        if (data.banner) setBannerForm(data.banner);
        if (data.faqs) setFaqs(data.faqs);
        if (data.testimonials) setTestimonials(data.testimonials);
      }
    } catch (e) {
      console.error('Error fetching CMS content:', e);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        showToast(`Inquiry marked as ${newStatus}`);
        loadInquiries();
      }
    } catch (e) {
      showToast('Failed to update status');
    }
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/cms/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bannerForm)
      });
      if (res.ok) {
        showToast('Top banner settings saved successfully!');
        if (onRefreshContent) onRefreshContent();
      }
    } catch (e) {
      showToast('Error saving banner');
    }
  };

  const handleAddFaq = async (e) => {
    e.preventDefault();
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;

    try {
      const res = await fetch('http://localhost:5000/api/cms/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFaq)
      });
      if (res.ok) {
        showToast('FAQ item added!');
        setNewFaq({ question: '', answer: '', category: 'Operations' });
        loadCmsData();
        if (onRefreshContent) onRefreshContent();
      }
    } catch (e) {
      showToast('Error adding FAQ');
    }
  };

  const handleDeleteFaq = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/cms/faqs/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast('FAQ deleted');
        loadCmsData();
        if (onRefreshContent) onRefreshContent();
      }
    } catch (e) {
      showToast('Error deleting FAQ');
    }
  };

  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    if (!newTest.name.trim() || !newTest.quote.trim()) return;

    try {
      const res = await fetch('http://localhost:5000/api/cms/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTest)
      });
      if (res.ok) {
        showToast('Testimonial published!');
        setNewTest({ name: '', role: '', company: '', quote: '', rating: 5 });
        loadCmsData();
        if (onRefreshContent) onRefreshContent();
      }
    } catch (e) {
      showToast('Error adding testimonial');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/cms/testimonials/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast('Testimonial deleted');
        loadCmsData();
        if (onRefreshContent) onRefreshContent();
      }
    } catch (e) {
      showToast('Error deleting testimonial');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-dark-950/85 backdrop-blur-xl animate-fadeIn">
      <div className="bg-dark-900 border border-slate-700/80 rounded-3xl max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Top Header */}
        <div className="px-6 py-4 bg-dark-950/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-400 border border-brand-500/30 flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Mr Chicken X — Admin CMS & Leads Control</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                  Connected
                </span>
              </h3>
              <p className="text-xs text-slate-400">Manage demo inquiries, top banner notices, customer reviews, and FAQs</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toast alert */}
        {notification && (
          <div className="bg-brand-500 text-white text-xs font-semibold px-4 py-2 flex items-center justify-between">
            <span>{notification}</span>
            <button onClick={() => setNotification('')}><X className="w-3.5 h-3.5" /></button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="px-6 pt-3 bg-dark-950/50 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition flex items-center gap-2 border-t-2 ${
              activeTab === 'inquiries'
                ? 'bg-dark-900 text-brand-400 border-brand-500'
                : 'text-slate-400 hover:text-slate-200 border-transparent'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Demo Inquiries ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('banner')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition flex items-center gap-2 border-t-2 ${
              activeTab === 'banner'
                ? 'bg-dark-900 text-brand-400 border-brand-500'
                : 'text-slate-400 hover:text-slate-200 border-transparent'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>Website Banner</span>
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition flex items-center gap-2 border-t-2 ${
              activeTab === 'faqs'
                ? 'bg-dark-900 text-brand-400 border-brand-500'
                : 'text-slate-400 hover:text-slate-200 border-transparent'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Manage FAQs ({faqs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition flex items-center gap-2 border-t-2 ${
              activeTab === 'testimonials'
                ? 'bg-dark-900 text-brand-400 border-brand-500'
                : 'text-slate-400 hover:text-slate-200 border-transparent'
            }`}
          >
            <Quote className="w-4 h-4" />
            <span>Testimonials ({testimonials.length})</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* TAB 1: INQUIRIES & LEADS */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2">
                <span className="text-xs font-bold text-slate-300">
                  Customer Demo Bookings & Enquiries (Live Database)
                </span>
                <button
                  onClick={loadInquiries}
                  className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-semibold"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingInquiries ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No inquiries found. Submit one via the Request a Demo form!
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-2xl bg-dark-950 border border-slate-800 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{inq.fullName}</span>
                            <span className="text-xs text-brand-400 font-semibold">({inq.businessName})</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                              inq.status === 'New' 
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' 
                                : inq.status === 'Contacted' 
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            }`}>
                              {inq.status}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-4">
                            <span>Phone: <strong className="text-slate-200">{inq.mobile}</strong></span>
                            {inq.email && <span>Email: <strong className="text-slate-200">{inq.email}</strong></span>}
                            <span>Fleet: <strong className="text-amber-400">{inq.fleetSize}</strong></span>
                          </div>
                        </div>

                        {/* Status switcher */}
                        <div className="flex items-center gap-1.5 self-start sm:self-auto">
                          <button
                            onClick={() => handleStatusChange(inq.id, 'New')}
                            className="px-2 py-1 rounded text-[10px] font-bold bg-slate-800 text-slate-300 hover:text-white"
                          >
                            New
                          </button>
                          <button
                            onClick={() => handleStatusChange(inq.id, 'Contacted')}
                            className="px-2 py-1 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 hover:bg-amber-500/30"
                          >
                            Contacted
                          </button>
                          <button
                            onClick={() => handleStatusChange(inq.id, 'Converted')}
                            className="px-2 py-1 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                          >
                            Converted
                          </button>
                        </div>
                      </div>

                      {/* Modules tags */}
                      {inq.modules && inq.modules.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-900">
                          {inq.modules.map((m, idx) => (
                            <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                              {m}
                            </span>
                          ))}
                        </div>
                      )}

                      {inq.message && (
                        <div className="text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/80">
                          <strong className="text-slate-400 block text-[10px] uppercase">Notes:</strong>
                          {inq.message}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: WEBSITE BANNER */}
          {activeTab === 'banner' && (
            <form onSubmit={handleSaveBanner} className="max-w-2xl space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                <input
                  type="checkbox"
                  id="bannerActive"
                  checked={bannerForm.isActive}
                  onChange={(e) => setBannerForm({ ...bannerForm, isActive: e.target.checked })}
                  className="w-4 h-4 accent-brand-500 cursor-pointer"
                />
                <label htmlFor="bannerActive" className="text-xs font-bold text-white cursor-pointer">
                  Enable Top Announcement Banner on Website
                </label>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Badge Tag</label>
                <input
                  type="text"
                  value={bannerForm.badge}
                  onChange={(e) => setBannerForm({ ...bannerForm, badge: e.target.value })}
                  className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Banner Announcement Text</label>
                <input
                  type="text"
                  value={bannerForm.text}
                  onChange={(e) => setBannerForm({ ...bannerForm, text: e.target.value })}
                  className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">CTA Button Text</label>
                  <input
                    type="text"
                    value={bannerForm.ctaText}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaText: e.target.value })}
                    className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">CTA Anchor / Link</label>
                  <input
                    type="text"
                    value={bannerForm.ctaLink}
                    onChange={(e) => setBannerForm({ ...bannerForm, ctaLink: e.target.value })}
                    className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Save & Update Banner
              </button>
            </form>
          )}

          {/* TAB 3: FAQS */}
          {activeTab === 'faqs' && (
            <div className="space-y-6">
              {/* Add FAQ form */}
              <form onSubmit={handleAddFaq} className="p-4 rounded-2xl bg-dark-950 border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider block">Add New FAQ</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Question..."
                      value={newFaq.question}
                      onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                      className="w-full bg-dark-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <select
                      value={newFaq.category}
                      onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                      className="w-full bg-dark-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="Operations">Operations</option>
                      <option value="Credit Risk">Credit Risk</option>
                      <option value="Driver Management">Driver Management</option>
                      <option value="Broker Workflows">Broker Workflows</option>
                      <option value="Data & Security">Data & Security</option>
                    </select>
                  </div>
                </div>
                <textarea
                  rows="2"
                  placeholder="Answer..."
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  className="w-full bg-dark-900 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition"
                >
                  Publish FAQ
                </button>
              </form>

              {/* List */}
              <div className="space-y-2">
                {faqs.map((f) => (
                  <div key={f.id} className="p-3 rounded-xl bg-dark-950 border border-slate-800 flex items-start justify-between gap-3 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-brand-400 uppercase">{f.category}</span>
                      <h4 className="font-bold text-white text-xs mt-0.5">{f.question}</h4>
                      <p className="text-slate-400 mt-1 text-[11px]">{f.answer}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteFaq(f.id)}
                      className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-500/10 transition shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              {/* Add Testimonial */}
              <form onSubmit={handleAddTestimonial} className="p-4 rounded-2xl bg-dark-950 border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider block">Add Testimonial</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Author Name (e.g. Rameshwar Rao)"
                    value={newTest.name}
                    onChange={(e) => setNewTest({ ...newTest, name: e.target.value })}
                    className="bg-dark-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Role (e.g. Founder & Trader)"
                    value={newTest.role}
                    onChange={(e) => setNewTest({ ...newTest, role: e.target.value })}
                    className="bg-dark-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={newTest.company}
                    onChange={(e) => setNewTest({ ...newTest, company: e.target.value })}
                    className="bg-dark-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <textarea
                  rows="2"
                  placeholder="Testimonial Quote..."
                  value={newTest.quote}
                  onChange={(e) => setNewTest({ ...newTest, quote: e.target.value })}
                  className="w-full bg-dark-900 border border-slate-800 rounded-xl p-3 text-xs text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition"
                >
                  Publish Testimonial
                </button>
              </form>

              {/* List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-3 rounded-xl bg-dark-950 border border-slate-800 flex justify-between gap-3 text-xs">
                    <div>
                      <div className="font-bold text-white">{t.name}</div>
                      <div className="text-[11px] text-slate-400">{t.role}, {t.company}</div>
                      <p className="text-slate-300 italic text-[11px] mt-1.5">"{t.quote}"</p>
                    </div>
                    <button
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-500/10 transition self-start"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
