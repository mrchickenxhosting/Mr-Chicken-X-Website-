import React, { useState } from 'react';
import { 
  Briefcase, ShieldCheck, Truck, Handshake, Users, 
  CheckCircle2, ArrowRight, Sparkles, Smartphone, Monitor 
} from 'lucide-react';
import { userRoles } from '../data/rolesData';

const iconMap = {
  Briefcase,
  ShieldCheck,
  Truck,
  Handshake,
  Users
};

export default function RolesSection({ onOpenDemo }) {
  const [activeRoleId, setActiveRoleId] = useState('owners');
  const activeRole = userRoles.find((r) => r.id === activeRoleId) || userRoles[0];

  return (
    <section id="roles" className="py-20 md:py-32 bg-dark-950 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" />
            Tailored Experiences for Every Team Member
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            One Platform. Different Roles. One Connected Business.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            A single unified source of truth, yet customized for every person in your supply chain—from the owner in the head office to the driver at a rural farm gate.
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {userRoles.map((role) => {
            const Icon = iconMap[role.icon] || Users;
            const isSelected = activeRoleId === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setActiveRoleId(role.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                  isSelected
                    ? 'bg-gradient-to-r from-brand-600 to-orange-500 text-white shadow-lg shadow-orange-500/25 border border-orange-400/40 scale-105'
                    : 'bg-dark-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{role.roleName}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Role Interactive Showcase */}
        <div className="bg-dark-900/90 rounded-3xl border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          {/* Subtle gradient splash */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Role Details & Checklist */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-400 px-2.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                  {activeRole.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                For {activeRole.roleName}
              </h3>
              <p className="text-sm font-medium text-brand-300 mb-4">
                {activeRole.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                {activeRole.description}
              </p>

              {/* Responsibilities list matching prompt */}
              <div className="space-y-2.5 mb-8">
                {activeRole.responsibilities.map((resp, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>

              {/* Real World Quote */}
              <blockquote className="p-4 rounded-2xl bg-dark-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-300 italic mb-6">
                {activeRole.highlightQuote}
              </blockquote>

              <button
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold border border-slate-700 transition"
              >
                <span>Request {activeRole.roleName} Walkthrough</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Column: Tailored Screen Interface Simulation */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-2xl bg-dark-950 border border-slate-800 shadow-xl space-y-4">
                
                {/* Header in simulated app */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                    <span className="text-xs font-bold text-white tracking-wide">
                      {activeRole.roleName} Mode
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Device: Auto-Adapted
                  </span>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-2">
                  {activeRole.viewMetrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                      <div className="text-[10px] text-slate-400">{m.label}</div>
                      <div className="text-xs sm:text-sm font-bold text-brand-300 mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Role Specific Mock Widget */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-400 text-[11px]">
                    <span>Current Focus:</span>
                    <span className="text-emerald-400 font-semibold">Active Session</span>
                  </div>
                  <div className="text-slate-200 font-semibold text-xs">
                    {activeRoleId === 'owners' && "Consolidated P&L • 14 Trucks En Route • Dues Aging Report"}
                    {activeRoleId === 'managers' && "Morning Dispatch Checklist • Driver Attendance • Shed Schedules"}
                    {activeRoleId === 'drivers' && "Trip #TR-894 GPS Navigation • Digital Tare Weigher • Fuel Voucher"}
                    {activeRoleId === 'brokers' && "Batch Allotment • Shed 3 Inspection • Supervisor Phone Handshake"}
                    {activeRoleId === 'lifters' && "Night Batch Roster • 320 Cages Loaded • Direct Bank Wages"}
                  </div>
                </div>

                {/* Permissions & Security Badge */}
                <div className="p-2.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-[11px] text-brand-300 flex items-center justify-between">
                  <span>RBAC Security:</span>
                  <span className="font-bold text-white">Confidentiality Enforced</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
