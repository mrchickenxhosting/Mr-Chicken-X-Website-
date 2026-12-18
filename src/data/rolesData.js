export const userRoles = [
  {
    id: "owners",
    roleName: "Business Owners & Traders",
    badge: "Executive Leadership",
    tagline: "Total strategic control and financial security over the entire enterprise",
    description: "Built for founders and trading firm owners who need real-time clarity on profit margins, working capital, and operational efficiency without micromanaging field phone calls.",
    responsibilities: [
      "Monitor overall business performance and net daily profitability",
      "Manage trips, bird purchases, and wholesale sales volumes",
      "Track operating expenses including diesel, driver wages, and tolls",
      "Monitor customer outstanding payments and enforce credit thresholds",
      "Access centralized audited reports and exportable ledgers",
      "Make strategic purchasing and pricing decisions based on live market trends"
    ],
    highlightQuote: "“I can open my phone from anywhere and know our exact net bird tonnage, cash collection, and driver locations in 5 seconds.”",
    viewMetrics: [
      { label: "Daily Volume", value: "34,800 kg" },
      { label: "Gross Margin", value: "₹14.20/kg" },
      { label: "Credit Health", value: "96.4% Good" }
    ],
    color: "from-amber-500/20 to-orange-500/10 border-orange-500/30",
    icon: "Briefcase"
  },
  {
    id: "managers",
    roleName: "Operations Managers",
    badge: "Field Supervision",
    tagline: "Flawless daily logistics execution and workforce accountability",
    description: "Designed for operational supervisors who schedule trips, coordinate drivers, allocate lifter crews, and oversee smooth morning dispatches.",
    responsibilities: [
      "Supervise daily loading and dispatch operations",
      "Manage employee rosters, driver availability, and shift assignments",
      "Monitor trips en route, transit times, and vehicle health",
      "Authorize delivery challans and verify driver expense receipts",
      "Maintain centralized operational records and resolve delivery bottlenecks",
      "Enforce compliance and prompt customer credit limit checks"
    ],
    highlightQuote: "“No more missing drivers or confusion about who has which vehicle. The morning dispatch that used to take 2 hours now runs on autopilot.”",
    viewMetrics: [
      { label: "Active Trips", value: "18 En Route" },
      { label: "Turnaround Time", value: "38 mins" },
      { label: "Vehicle Uptime", value: "98.2%" }
    ],
    color: "from-blue-500/20 to-indigo-500/10 border-blue-500/30",
    icon: "ShieldCheck"
  },
  {
    id: "drivers",
    roleName: "Commercial Drivers",
    badge: "Logistics On The Move",
    tagline: "One-touch mobile interface for routes, weights, and sales",
    description: "Simplified, multilingual-friendly mobile workflow allowing drivers to log gross/tare weights, record fuel bills, and execute peer bird transfers without paperwork.",
    responsibilities: [
      "Access assigned trips, destination farm GPS, and supervisor contacts",
      "Manage trip gross weight and empty cage tare entries",
      "Participate in authenticated driver-to-driver bird transfers",
      "Log trip diesel fills and en-route expenses with photo receipts",
      "Generate digital customer delivery challans at retail drop points",
      "Maintain clean trip logs for prompt wage and batta settlement"
    ],
    highlightQuote: "“I don't have to carry handwritten slips or argue with shop owners over cage counts. The app calculates everything automatically.”",
    viewMetrics: [
      { label: "Assigned Trips", value: "Trip #TR-882" },
      { label: "Loaded Cages", value: "140 Cages" },
      { label: "Net Bird Wt", value: "3,250 kg" }
    ],
    color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    icon: "Truck"
  },
  {
    id: "brokers",
    roleName: "Procurement Brokers",
    badge: "Supply Network",
    tagline: "Transparent farm lot coordination and quick trader verification",
    description: "Dedicated external portal empowering poultry brokers to assign farm batches, register farm supervisor contacts, and streamline lot acceptance.",
    responsibilities: [
      "Access assigned broker trips and procurement allocations",
      "Accept and update trip details digitally with one tap",
      "Submit farm names, exact shed locations, and supervisor mobile numbers",
      "Confirm bird age, estimated average weight, and batch quantity",
      "Coordinate seamlessly with traders without unending phone tag",
      "Track commission credits and verified batch delivery records"
    ],
    highlightQuote: "“I can book a 10-ton batch for a trader with complete shed details in 60 seconds, and their truck arrives at the farm right on time.”",
    viewMetrics: [
      { label: "Active Lots", value: "4 Farms" },
      { label: "Confirmed Wt", value: "12,400 kg" },
      { label: "Status", value: "Verified" }
    ],
    color: "from-purple-500/20 to-violet-500/10 border-purple-500/30",
    icon: "Handshake"
  },
  {
    id: "lifters",
    roleName: "Bird Lifters & Loading Crews",
    badge: "Catching Crew",
    tagline: "Structured workforce records, fair wages, and shift transparency",
    description: "Gives catching crews and loading staff clear trip assignments, cage handling records, and transparent wage calculations.",
    responsibilities: [
      "Maintain verified employee profiles and emergency contacts",
      "View assigned night catching trips and departure schedules",
      "Record cage loading counts alongside driver verification",
      "Access transparent per-trip or per-ton wage records",
      "Ensure prompt wage disbursements through registered bank accounts",
      "Work within a safe, organized, and respected business structure"
    ],
    highlightQuote: "“Our team knows exactly which farm we are going to and our wage calculations are always 100% fair and on time.”",
    viewMetrics: [
      { label: "Shift", value: "Night Batch" },
      { label: "Cages Handled", value: "320 Cages" },
      { label: "Pay Status", value: "Direct Bank" }
    ],
    color: "from-cyan-500/20 to-sky-500/10 border-cyan-500/30",
    icon: "Users"
  }
];
