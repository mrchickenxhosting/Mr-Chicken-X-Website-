import React, { useState } from 'react';
import { Briefcase, ShieldCheck, Truck, Handshake, Users, Shield, Check } from 'lucide-react';

export default function RolesSimple() {
  const [role, setRole] = useState('traders');

  const roleDetails = {
    traders: {
      title: 'Poultry Traders (Business Owners)',
      systemScreens: 'Dashboard, Masters, Outstanding, Trips, Sales, Day Close, Reports',
      tagline: 'Total control over daily profits, cash collections, and credit limits',
      points: [
        "Executive Dashboard: Today's sales, daily collections, birds sold, and active trips",
        'Set customer credit limits to stop bad debts and cash flow bottlenecks',
        'View and authorize trip dispatch, purchase rates, and vehicle allocations',
        '1-click export of trip profit reports and customer ledgers to Excel (.xlsx)',
      ],
    },
    managers: {
      title: 'Operations Managers',
      systemScreens: 'Trips Dispatch, Masters, Sales Verification, Close Day',
      tagline: 'Seamless morning fleet loading, yard supervision, and daily cash audit',
      points: [
        'Create and assign trips to vehicles, drivers, lifters, and farm sheds',
        'Verify driver sales bills and weighbridge numbers before day closure',
        'Deduct diesel bills, tolls, and driver allowances in the Close Day screen',
        'Manage vehicle availability and review uploaded RC book documents',
      ],
    },
    drivers: {
      title: 'Delivery Partners (Drivers)',
      systemScreens: '/lifting (Farm Pickup) & /chicken-sales (Sales Billing)',
      tagline: 'Simple mobile screen with large buttons for highway & farm work',
      points: [
        'Cage-by-cage entry system: enter cage number, bird count, gross & tare weight',
        'Retail & wholesale billing: select customer, enter weight & rate to generate bill',
        'Transfer bird cages to peer drivers mid-route with 4-digit PIN verification',
        'Snap photos of diesel receipts for instant approval and reimbursement',
      ],
    },
    brokers: {
      title: 'Procurement Brokers',
      systemScreens: '/brokertrip (Dedicated Broker Portal)',
      tagline: 'Digital lot allotment without endless 3 AM phone calls',
      points: [
        'Log into dedicated Broker Portal with custom restricted view',
        'Submit farm shed names, shed numbers, and farm supervisor mobile numbers',
        'Confirm batch bird count, average bird weight, and purchase rate per kg',
        'Track verified lot delivery records and commission dues automatically',
      ],
    },
    lifters: {
      title: 'Bird Lifters (Catching Crews)',
      systemScreens: '/lifting (Loading Crew Roster)',
      tagline: 'Transparent night-shift roster and fair per-trip wages',
      points: [
        'View assigned night catching trips, departure times, and destination farms',
        'Verify cage loading counts alongside driver sign-off',
        'Transparent wage ledger (calculated per trip or per ton handled)',
        'Direct bank/UPI transfer records for timely wage payments',
      ],
    },
    admins: {
      title: 'Platform Administrators (Superadmin)',
      systemScreens: '/admin/dashboard & /admin/traders',
      tagline: 'Multi-tenant oversight across all registered poultry trading firms',
      points: [
        'Manage all registered poultry trading firms (Traders Master)',
        'Monitor active user seats, fleet sizes, and system uptime across regions',
        'Manage subscriptions, branch activations, and tenant security',
        'Oversee platform-wide analytics and audit logs',
      ],
    },
  };

  const curr = roleDetails[role];

  return (
    <section id="roles" className="py-16 md:py-24 bg-[#F0F2F5] dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-red-400 bg-red-100 dark:bg-red-950/60 px-3.5 py-1 rounded-full border border-red-200 dark:border-red-800/60">
            Role-Based Access Control (RBAC)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            One Unified ERP • 6 Specialized Roles.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            Every user sees only what they need to see. Built-in permission barriers protect your sensitive purchase rates and profit margins.
          </p>
        </div>

        {/* Role Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-6">
          {[
            { id: 'traders', label: 'Traders (Owners)', icon: Briefcase },
            { id: 'managers', label: 'Managers', icon: ShieldCheck },
            { id: 'drivers', label: 'Drivers (/lifting & sales)', icon: Truck },
            { id: 'brokers', label: 'Brokers (/brokertrip)', icon: Handshake },
            { id: 'lifters', label: 'Lifters (Crews)', icon: Users },
            { id: 'admins', label: 'Platform Admins', icon: Shield },
          ].map((item) => {
            const Icon = item.icon;
            const active = role === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setRole(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Role Content Card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-fb-card dark:shadow-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{curr.title}</h3>
            <span className="text-xs font-mono font-bold text-brand-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-2.5 py-1 rounded border border-red-200 dark:border-red-800/60 self-start sm:self-auto">
              Screens: {curr.systemScreens}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mb-5">
            {curr.tagline}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            {curr.points.map((pt, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700/60"
              >
                <Check className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
