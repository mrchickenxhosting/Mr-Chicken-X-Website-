import React, { useState } from 'react';
import { 
  Truck, DollarSign, TrendingUp, AlertTriangle, ShieldCheck, 
  ArrowRightLeft, Fuel, CheckCircle2, Clock, MapPin, Scale, ChevronRight 
} from 'lucide-react';

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState('trips'); // 'trips' | 'ledger' | 'credit' | 'transfer'

  const mockTrips = [
    {
      id: "TR-894",
      vehicle: "MH-12-RN-4820 (Tata 407)",
      driver: "Ramesh Pawar",
      farm: "Balaji Broiler Shed 4, Baramati",
      cages: 140,
      netWeight: "3,480 kg",
      rate: "₹94.50/kg",
      status: "En Route",
      statusColor: "text-amber-400 bg-amber-400/10 border-amber-400/30",
      progress: "75%",
      dest: "Kalyan Wholesale Mandi"
    },
    {
      id: "TR-895",
      vehicle: "MH-14-BT-9102 (Eicher Pro)",
      driver: "Gurmeet Singh",
      farm: "Suguna Breeder Cluster B, Sangli",
      cages: 210,
      netWeight: "5,120 kg",
      rate: "₹92.00/kg",
      status: "Loading",
      statusColor: "text-blue-400 bg-blue-400/10 border-blue-400/30",
      progress: "30%",
      dest: "Vashi APMC Center"
    },
    {
      id: "TR-892",
      vehicle: "MH-09-CQ-3318 (Mahindra Bolero)",
      driver: "Sanjay Shinde",
      farm: "Apex Farm Shed 1, Satara",
      cages: 90,
      netWeight: "2,190 kg",
      rate: "₹96.00/kg",
      status: "Delivered",
      statusColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
      progress: "100%",
      dest: "Hadapsar Retail Hub"
    }
  ];

  const creditAccounts = [
    {
      name: "Star Fresh Chicken Center",
      owner: "Mohsin Qureshi",
      balance: "₹3,42,000",
      limit: "₹3,50,000",
      status: "ORANGE",
      statusText: "97% Limit - Pending Clearance",
      aging: "6 days overdue"
    },
    {
      name: "Royal Broiler Retails (5 Outlets)",
      owner: "Jameel Akhtar",
      balance: "₹6,80,000",
      limit: "₹5,00,000",
      status: "RED",
      statusText: "DISPATCH LOCKED - OVER LIMIT",
      aging: "14 days overdue"
    },
    {
      name: "City Fresh Meat Hub",
      owner: "Tanaji Sawant",
      balance: "₹94,500",
      limit: "₹4,00,000",
      status: "GREEN",
      statusText: "Healthy (23% utilized)",
      aging: "Current on terms"
    }
  ];

  return (
    <div className="w-full rounded-2xl bg-dark-900 border border-slate-700/80 shadow-2xl overflow-hidden backdrop-blur-2xl">
      
      {/* Top Application Bar */}
      <div className="bg-dark-950/90 border-b border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Mr Chicken X ERP <span className="text-slate-500">/ Live Operations v2.4</span>
          </span>
        </div>

        {/* Mockup Tab Selector */}
        <div className="flex items-center gap-1 bg-dark-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab('trips')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              activeTab === 'trips'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Trips
          </button>
          <button
            onClick={() => setActiveTab('ledger')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              activeTab === 'ledger'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Trip Financials
          </button>
          <button
            onClick={() => setActiveTab('credit')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              activeTab === 'credit'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Credit Control
          </button>
          <button
            onClick={() => setActiveTab('transfer')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              activeTab === 'transfer'
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Driver Transfer
          </button>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4 bg-dark-950/40 border-b border-slate-800/80">
        <div className="bg-dark-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Today's Net Bird Weight</span>
            <Scale className="w-3.5 h-3.5 text-brand-400" />
          </div>
          <div className="text-lg font-bold text-white tracking-tight">34,820 kg</div>
          <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
            <span>+14.2% vs yesterday</span>
          </div>
        </div>

        <div className="bg-dark-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Active Trips</span>
            <Truck className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-lg font-bold text-white tracking-tight">14 Dispatched</div>
          <div className="text-[11px] text-blue-400 font-medium flex items-center gap-1 mt-0.5">
            <span>10 En Route • 4 Loading</span>
          </div>
        </div>

        <div className="bg-dark-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Avg Procurement Rate</span>
            <DollarSign className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-lg font-bold text-white tracking-tight">₹93.40 / kg</div>
          <div className="text-[11px] text-amber-400 font-medium flex items-center gap-1 mt-0.5">
            <span>Avg Sales: ₹108.60/kg</span>
          </div>
        </div>

        <div className="bg-dark-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Estimated Gross Margin</span>
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-lg font-bold text-emerald-400 tracking-tight">+₹5,29,264</div>
          <div className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
            <span>Net +₹15.20 margin/kg</span>
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="p-4 sm:p-5">
        
        {/* TAB 1: LIVE TRIPS */}
        {activeTab === 'trips' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
              <span className="font-semibold text-slate-200">Live Vehicle Fleet Status (GPS & Weight Synchronized)</span>
              <span>Updated 3 mins ago</span>
            </div>

            <div className="space-y-2.5">
              {mockTrips.map((trip) => (
                <div key={trip.id} className="p-3.5 rounded-xl bg-dark-950/70 border border-slate-800/90 hover:border-slate-700 transition flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-800/80 text-brand-400 mt-0.5">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-white text-sm">{trip.id}</span>
                        <span className="text-xs text-slate-300 font-mono bg-slate-800/60 px-1.5 py-0.5 rounded border border-slate-700">
                          {trip.vehicle}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${trip.statusColor}`}>
                          {trip.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="flex items-center gap-1 text-slate-300">
                          <MapPin className="w-3 h-3 text-brand-400" />
                          {trip.farm}
                        </span>
                        <span>• Driver: <strong className="text-slate-200">{trip.driver}</strong></span>
                        <span>• Dest: <strong className="text-slate-200">{trip.dest}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/60 text-xs">
                    <div className="text-right">
                      <div className="text-slate-400 text-[11px]">Payload</div>
                      <div className="font-bold text-white">{trip.netWeight} ({trip.cages} Cages)</div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-400 text-[11px]">Rate / kg</div>
                      <div className="font-bold text-amber-400">{trip.rate}</div>
                    </div>
                    <div className="w-20 hidden sm:block">
                      <div className="text-[10px] text-slate-400 text-right mb-1">{trip.progress}</div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-brand-500 h-full rounded-full" style={{ width: trip.progress }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TRIP FINANCIALS & COST PER KG */}
        {activeTab === 'ledger' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-dark-950/70 border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Automated Trip Margin Analysis (Trip #TR-894)
                </span>
                <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  Profitable (+15.8% Margin)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mb-3">
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Gross Procurement Cost</span>
                  <span className="text-base font-bold text-white">₹3,28,860</span>
                  <span className="text-[10px] text-slate-500 block">3,480 kg × ₹94.50/kg</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Trip Expenses (Fuel + Driver)</span>
                  <span className="text-base font-bold text-amber-400">₹6,850</span>
                  <span className="text-[10px] text-slate-500 block">Landed add-on: ₹1.97/kg</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Expected Wholesale Sales</span>
                  <span className="text-base font-bold text-emerald-400">₹3,88,020</span>
                  <span className="text-[10px] text-slate-500 block">3,480 kg × ₹111.50/kg</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-brand-500/10 border border-brand-500/30 flex items-center justify-between text-xs">
                <span className="text-brand-300 font-medium">True Landed Cost per Kg: <strong>₹96.47</strong></span>
                <span className="text-white font-bold">Net Profit This Trip: <span className="text-emerald-400">+₹52,310</span></span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CREDIT RISK MATRIX */}
        {activeTab === 'credit' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
              <span className="font-semibold text-slate-200">Customer Credit Health & Automated Dispatch Lock</span>
              <span className="text-brand-400 font-medium">3 Color Risk Engine</span>
            </div>

            <div className="space-y-2.5">
              {creditAccounts.map((acc, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-dark-950/70 border border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{acc.name}</span>
                      <span className="text-xs text-slate-400">({acc.owner})</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      Outstanding: <strong className="text-white">{acc.balance}</strong> / Limit: <span className="text-slate-300">{acc.limit}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400 hidden sm:inline">{acc.aging}</span>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wider flex items-center gap-1.5 ${
                      acc.status === 'RED' 
                        ? 'bg-red-500/20 text-red-400 border-red-500/40' 
                        : acc.status === 'ORANGE'
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                    }`}>
                      {acc.status === 'RED' && <AlertTriangle className="w-3.5 h-3.5" />}
                      {acc.status === 'GREEN' && <ShieldCheck className="w-3.5 h-3.5" />}
                      {acc.statusText}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DRIVER-TO-DRIVER TRANSFER */}
        {activeTab === 'transfer' && (
          <div className="p-4 rounded-xl bg-dark-950/70 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider">
              <ArrowRightLeft className="w-4 h-4 text-brand-400" />
              <span>En-Route Driver Handover Workflow</span>
            </div>
            <p className="text-xs text-slate-400">
              When vehicles balance route loads or meet market demand mid-transit, both drivers verify cages and bird weights with instant PIN authentication.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-[11px] text-slate-400 block">Transferring Driver</span>
                <span className="text-sm font-bold text-white">Ramesh Pawar (Tata 407)</span>
                <span className="text-xs text-amber-400 block mt-1">Deducting: 40 Cages (980 kg)</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-[11px] text-slate-400 block">Receiving Driver</span>
                <span className="text-sm font-bold text-white">Anand Ghadge (Mahindra Bolero)</span>
                <span className="text-xs text-emerald-400 block mt-1">Accepting: 40 Cages (980 kg) • PIN: Verified</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Ledger Updated Instantly • Zero Roadside Inventory Pilferage
              </span>
              <span className="font-mono text-slate-400">Audit #XFER-992</span>
            </div>
          </div>
        )}

      </div>

      {/* Mockup Footer */}
      <div className="px-4 py-2.5 bg-dark-950/90 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
          End-to-End Role-Based Encryption & Audit Trail Active
        </span>
        <span className="hidden sm:inline font-mono text-slate-500">
          Sync status: 100% Real-time Cloud Link
        </span>
      </div>

    </div>
  );
}
