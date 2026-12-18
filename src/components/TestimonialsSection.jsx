import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection({ testimonials }) {
  const items = testimonials && testimonials.length > 0 ? testimonials : [
    {
      id: "test-1",
      name: "Rajeshwar Choudhary",
      role: "Managing Director",
      company: "Apex Broiler Traders & Logistics",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      quote: "Before Mr Chicken X, tracking 15 trucks across 40 rural farms meant non-stop midnight phone calls and misplaced weight slips. Now, every bird weighed at the farm is instantly logged, cage weights are deducted automatically, and driver handover takes seconds."
    },
    {
      id: "test-2",
      name: "Vikramjit Singh",
      role: "Founder & Lead Trader",
      company: "Punjab Poultry Consortium",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      quote: "The Red-Orange-Green customer credit system alone saved our business over ₹12 Lakhs in the first quarter. When a customer reaches their credit threshold, the system flags the driver before delivery."
    },
    {
      id: "test-3",
      name: "Mohammad Irfan",
      role: "Operations Head",
      company: "Deccan Bird Logistics",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      quote: "Driver-to-driver selling was our biggest operational leak. With Mr Chicken X's digital handover workflow, both drivers verify cage count and bird weight digitally on their mobile phones before the transfer is closed."
    }
  ];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Field-Proven Success
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Trusted by Modern Poultry Trading Fleets.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Hear from business owners, procurement leaders, and logistics heads who replaced manual registers with Mr Chicken X.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-dark-900/80 border border-slate-800 hover:border-brand-500/30 transition-all duration-300 hover:shadow-card-dark flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-slate-800 absolute top-6 right-6 group-hover:text-brand-500/20 transition-colors" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-300 leading-relaxed italic mb-8 relative z-10">
                  "{item.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-slate-800">
                <img
                  src={item.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"}
                  alt={item.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-brand-500/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                  </h4>
                  <p className="text-xs text-slate-400">
                    {item.role}, <span className="text-slate-300">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
