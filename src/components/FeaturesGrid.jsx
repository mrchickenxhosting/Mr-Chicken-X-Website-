import React from 'react';
import {
  Truck,
  Scale,
  Handshake,
  ShieldAlert,
  Users,
  Car,
  Warehouse,
  Fuel,
  FileSpreadsheet,
  QrCode,
  ArrowRightLeft,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export default function FeaturesGrid() {
  const realSystemFeatures = [
    {
      title: 'Trip Management & Dispatch',
      systemRoute: '/trips',
      desc: 'Create trips, assign commercial vehicles, drivers, lifter crews, and farms. Track trip status live from loading to final delivery.',
      tag: 'Live Trip Lifecycle',
      icon: Truck,
    },
    {
      title: 'Cage-by-Cage Farm Lifting',
      systemRoute: '/lifting',
      desc: 'Mobile-first screen for drivers at the farm shed. Log cage numbers, bird counts, gross weights, and auto-subtract empty cage tare.',
      tag: 'Driver Farm Lifting',
      icon: Scale,
    },
    {
      title: 'Dedicated Broker Trips Portal',
      systemRoute: '/brokertrip',
      desc: 'Dedicated login for brokers. Brokers view assigned lots and submit farm shed names, shed numbers, and farm supervisor phone numbers.',
      tag: 'Broker Portal',
      icon: Handshake,
    },
    {
      title: 'Customer Outstanding & Credit Limits',
      systemRoute: '/outstanding',
      desc: 'Monitor customer dues, sales credit ledgers, and Red/Orange/Green risk status. Locks driver deliveries if credit limit is breached.',
      tag: 'Red/Green Credit Lock',
      icon: ShieldAlert,
    },
    {
      title: 'Day Closure & Expense Settlement',
      systemRoute: '/close-day',
      desc: 'Manager reconciles trip cash collections and deducts diesel pump receipts, driver batta, and toll charges for official day close.',
      tag: 'Cash & Expense Close',
      icon: Fuel,
    },
    {
      title: 'Vehicle Fleet & RC Book Upload',
      systemRoute: '/user/cars',
      desc: 'Manage commercial trucks, pickups, and cage payload capacities. Upload and store digital RC Book documents (PDF/images) with status tracking.',
      tag: 'RC Document Storage',
      icon: Car,
    },
    {
      title: 'Delivery Partners (Driver KYC)',
      systemRoute: '/user/drivers',
      desc: 'Complete driver profiles with mobile numbers, driving license expiry, Aadhaar, PAN card, and bank accounts for instant batta transfer.',
      tag: 'Driver KYC & Bank',
      icon: Users,
    },
    {
      title: 'Lifters (Night Loading Crews)',
      systemRoute: '/user/lifter',
      desc: 'Manage night-shift bird catching and loading teams. Assign lifters to night trips and calculate transparent per-trip/per-ton wages.',
      tag: 'Catching Crews',
      icon: Users,
    },
    {
      title: 'Farmers & GPS Shed Locations',
      systemRoute: '/user/farmers',
      desc: "Store farm addresses, shed numbers, integrator companies (Suguna, Venky's, IB, Sneha), and GPS coordinates for driver navigation.",
      tag: 'GPS Pin Drops',
      icon: Warehouse,
    },
    {
      title: 'Delivery Challan (DC) & QR Code',
      systemRoute: '/trips/:id/dc',
      desc: 'Automated digital Delivery Challan with cage-wise breakdown, tare deduction, net bird weight, and verified QR code for buyers.',
      tag: 'QR Verified Challans',
      icon: QrCode,
    },
    {
      title: 'Driver-to-Driver Stock Transfer',
      systemRoute: 'Highway Transfer',
      desc: "Transfer bird cages between trucks mid-route with 4-digit PIN verification. Instantly updates both vehicles' stock with zero loss.",
      tag: 'En-Route Handover',
      icon: ArrowRightLeft,
    },
    {
      title: 'Manager Sales Verification',
      systemRoute: '/sales',
      desc: 'Supervisors audit all sales records, weights, and customer collections for each trip before signing off on final settlements.',
      tag: 'Supervisor Audit',
      icon: CheckCircle2,
    },
    {
      title: 'One-Click Excel Reports',
      systemRoute: '/reports',
      desc: 'Generate trip reports, trip sales breakdowns, customer sales history, and export to Excel (.xlsx) with one click for accounting.',
      tag: 'Instant XLSX Export',
      icon: FileSpreadsheet,
    },
    {
      title: 'Multi-Role Security (RBAC)',
      systemRoute: 'Role Engine',
      desc: 'Platform Admin, Trader, Manager, Driver, Broker, and Lifter roles. Owners see profits; drivers only see their assigned route.',
      tag: 'Strict Privacy',
      icon: Lock,
    },
  ];

  return (
    <section
      id="features"
      className="py-16 md:py-24 bg-white dark:bg-slate-900 border-t border-b border-slate-200 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-3.5 py-1 rounded-full border border-red-200 dark:border-red-800/60">
            Real Features of the Application
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            Every Module You Use In Mr Chicken X.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
            Built for real poultry trading operations — from farm shed cage-by-cage lifting to driver highway transfers, day closure, and Excel reports.
          </p>
        </div>

        {/* Features 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {realSystemFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-brand-300 dark:hover:border-brand-500/60 shadow-sm hover:shadow-fb-hover dark:hover:shadow-xl transition-all duration-200 flex flex-col justify-between group hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/70 text-brand-600 dark:text-red-400 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        {f.systemRoute}
                      </span>
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                        {f.tag}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                  <span>In Mr Chicken X System</span>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
