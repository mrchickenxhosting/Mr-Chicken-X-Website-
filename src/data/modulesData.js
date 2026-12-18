export const systemModules = [
  {
    id: "dashboard",
    code: "A",
    title: "Business Dashboard",
    category: "Analytics & Oversight",
    tagline: "Executive command center for total operational visibility",
    summary: "A centralized dashboard that gives business owners an immediate 360-degree pulse of their entire trading operations without checking multiple registers.",
    features: [
      "Total trips and active trips in real time",
      "Total birds purchased and sold today / MTD",
      "Total weight calculation (Gross, Tare, Net kg)",
      "Sales overview and revenue tracking",
      "Business expenses breakdown (diesel, driver, maintenance)",
      "Financial summaries and estimated gross margins",
      "Operational statistics and vehicle utilization rates",
      "Critical alerts (overdue payments, transit delays)",
      "One-click quick access to all operational sub-modules"
    ],
    businessBenefit: "Owners can understand their business performance, margins, and fleet status in seconds without calling drivers or checking manual registers.",
    icon: "LayoutDashboard",
    stats: { primary: "100%", label: "Real-time Visibility" }
  },
  {
    id: "trips",
    code: "B",
    title: "Trip Management",
    category: "Core Logistics",
    tagline: "End-to-end bird procurement and transit lifecycle",
    summary: "Manage the complete bird procurement and transportation process from farm dispatch to final retail delivery.",
    features: [
      "Create, dispatch, and track trips digitally",
      "Assign drivers, lifters, and specific vehicles",
      "Select registered farms, sheds, and suppliers",
      "Record bird quantities and cage distributions",
      "Record gross loaded weight and tare calculations",
      "Manage trip dates, departure times, and arrival windows",
      "Track trip status (Dispatched, En Route, Delivered, Verified)",
      "Manage on-route trip expenses (diesel, tolls, police/permits)",
      "Record purchase rates per kg and batch quality",
      "Maintain permanent, audit-ready trip history",
      "Manage two-step trip verification and financial closure"
    ],
    businessBenefit: "Every single trip becomes digitally recorded, completely traceable, and immune to unauthorized paper alterations.",
    icon: "Truck",
    stats: { primary: "Zero", label: "Paper Slip Loss" }
  },
  {
    id: "brokers",
    code: "C",
    title: "Broker Management",
    category: "Procurement Network",
    tagline: "Dedicated workflows for broker-driven farm purchases",
    summary: "Manage broker-based procurement operations with dedicated logins, automated commission tracking, and farm supervisor data capture.",
    features: [
      "Register and manage broker profiles and commission terms",
      "Assign trips directly to designated brokers",
      "Broker-specific dashboard and restricted access view",
      "Broker mobile login and digital trip acceptance workflow",
      "Record farm supervisor names and direct phone numbers",
      "Enter exact farm names, geo-locations, and batch age",
      "Record farm gate contact numbers for smooth driver arrival",
      "Manage broker-related procurement pricing and reconciliation",
      "Maintain historical broker performance and reliability scorecards"
    ],
    businessBenefit: "Traders can streamline broker transactions without depending entirely on chaotic phone calls and unverified handwritten chits.",
    icon: "Handshake",
    stats: { primary: "2.4x", label: "Faster Farm Coordination" }
  },
  {
    id: "drivers",
    code: "D",
    title: "Driver Management",
    category: "Workforce & Compliance",
    tagline: "Comprehensive driver profiles, payroll, and trip assignments",
    summary: "Manage all commercial drivers, KYC documentation, license validity, payroll, and route accountability from a single window.",
    features: [
      "Driver registration and digital profile management",
      "Contact details, emergency contacts, and blood group",
      "Aadhaar card and PAN documentation storage",
      "Driving license validity monitoring and expiry alerts",
      "Bank account and UPI details for direct expense disbursements",
      "Salary, monthly batta, and trip-based incentive tracking",
      "Real-time driver availability status (Free, Assigned, On Route)",
      "Trip assignment history with performance ratings",
      "Driver incident logging and bird mortality records"
    ],
    businessBenefit: "Maintain verified, organized employee records and hold drivers accountable for transit timing and bird care.",
    icon: "Users",
    stats: { primary: "100%", label: "Document Compliance" }
  },
  {
    id: "lifters",
    code: "E",
    title: "Lifter Management",
    category: "Workforce & Compliance",
    tagline: "Workforce coordination for loading and unloading crews",
    summary: "Manage bird catching and loading crews (lifters) who handle high-stress farm catching, cage stacking, and bird handling.",
    features: [
      "Lifter crew registration and master roster",
      "Personal information and verified identification",
      "Salary and wage calculation (per trip or per ton handled)",
      "Bank account details for streamlined disbursements",
      "Digital role-based mobile login for crew leads",
      "Shift attendance and assignment to specific night trips",
      "Operational records tracking cage handling efficiency"
    ],
    businessBenefit: "Eliminates wage disputes, streamlines field operations, and maintains reliable workforce availability for nighttime catching operations.",
    icon: "UserCheck",
    stats: { primary: "100%", label: "Wage Transparency" }
  },
  {
    id: "vehicles",
    code: "F",
    title: "Vehicle / Car Management",
    category: "Fleet Logistics",
    tagline: "Fleet maintenance, registration, and payload efficiency",
    summary: "Complete registry and lifecycle management of all transport trucks, pickup vans, and supervisory vehicles used in trading operations.",
    features: [
      "Vehicle registration and fleet master database",
      "Vehicle make, model, chassis, and cage capacity specs",
      "Registration number and digital RC book documentation",
      "Fitness certificate, National Permit, and PUC tracking",
      "Insurance expiry alerts and road tax status",
      "Real-time vehicle availability status (In Yard, Loading, En Route, Service)",
      "Odometer logging and diesel mileage benchmarking"
    ],
    businessBenefit: "Maintains high fleet uptime, avoids regulatory penalties, and ensures vehicles are appropriately matched to batch payload sizes.",
    icon: "Car",
    stats: { primary: "98.5%", label: "Fleet Uptime" }
  },
  {
    id: "farms",
    code: "G",
    title: "Farm & Supplier Management",
    category: "Procurement Network",
    tagline: "Centralized supplier directory and procurement histories",
    summary: "Maintain detailed directories of poultry farms, hatcheries, integrator companies, and independent farmers across all operating territories.",
    features: [
      "Farm and supplier digital registration",
      "Primary contact names, phone numbers, and WhatsApp links",
      "Precise farm location, GPS coordinates, and access road notes",
      "Farm identification numbers and shed capacity metrics",
      "Integrator affiliation (Venky's, Suguna, IB, Sneha, etc.)",
      "Supplier bank settlement records and payment terms",
      "Historical procurement records with average bird weights and rates"
    ],
    businessBenefit: "Enables instant procurement dispatch, eliminates farm misdirection, and equips traders with data during rate negotiations.",
    icon: "Warehouse",
    stats: { primary: "360°", label: "Supplier Ledger" }
  },
  {
    id: "sales",
    code: "H",
    title: "Sales Management",
    category: "Revenue & Commerce",
    tagline: "Rapid bird billing, cage tracking, and sales ledger",
    summary: "Manage rapid bird sales to wholesalers, retailers, cutting shops, and institutional buyers with automated weight calculations.",
    features: [
      "Instant creation of sales vouchers and bills",
      "Customer selection from organized master directory",
      "Record bird quantities and cage numbers unloaded",
      "Gross weight, tare weight, and automated net weight computation",
      "Dynamic sales rates per kg with customer tier pricing",
      "Instant automated calculation of sales totals and discounts",
      "Sales verification and digital customer signature/acknowledgement",
      "Complete historical sales ledger exportable to Excel/PDF"
    ],
    businessBenefit: "Eliminates calculation errors at crowded unloading points, speeding up truck turnaround while capturing every rupee accurately.",
    icon: "Receipt",
    stats: { primary: "3x", label: "Faster Billing Speed" }
  },
  {
    id: "transfers",
    code: "I",
    title: "Driver-to-Driver Bird Selling",
    category: "Advanced Operations",
    tagline: "Peer-to-peer route balancing and en-route stock transfers",
    summary: "A purpose-built operational module allowing drivers to transfer birds between vehicles on route or sell directly to peer drivers without inventory leakage.",
    features: [
      "Initiate driver-to-driver stock transfers directly from mobile",
      "Source driver and vehicle verification",
      "Receiving driver and vehicle verification with PIN acceptance",
      "Record precise bird counts, cage IDs, and transfer weights",
      "Dual-driver digital handshake and confirmation",
      "Automated inventory re-allocation in master database",
      "Audit trail preventing unauthorized roadside bird sales"
    ],
    businessBenefit: "Provides complete transparency and stops stock pilferage when vehicles balance route loads or meet market demand mid-transit.",
    icon: "Repeat",
    stats: { primary: "100%", label: "Transfer Audit Trail" }
  },
  {
    id: "expenses",
    code: "J",
    title: "Expense Management",
    category: "Financial Control",
    tagline: "Trip-wise costing, fuel logging, and overhead tracking",
    summary: "Record and categorize all operational expenditures to determine the true landed cost per bird and trip profitability.",
    features: [
      "Trip-wise diesel expense tracking with fuel slip photo uploads",
      "Driver batta, loading labor, and food allowances",
      "Toll charges, border taxes, and interstate permits",
      "Vehicle maintenance and emergency tire repairs",
      "Calculation of true cost per kilogram for every trip",
      "Multi-trip aggregated expense reports by vehicle and driver",
      "Approval workflow for owner/manager authorization"
    ],
    businessBenefit: "Gives business owners crystal-clear visibility into actual trip costs, helping pinpoint fuel waste and unprofitable routes.",
    icon: "TrendingDown",
    stats: { primary: "18.4%", label: "Average Fuel & Loss Savings" }
  },
  {
    id: "credit",
    code: "K",
    title: "Customer Management & Credit Control",
    category: "Financial Control",
    tagline: "Tri-Color risk indicators and automated credit safeguards",
    summary: "Prevent bad debts and accelerate cash flow with automated customer credit limits, payment histories, and Red/Orange/Green health indicators.",
    features: [
      "Complete customer profile and shop location data",
      "Comprehensive customer purchase and payment histories",
      "Real-time outstanding balance tracking and aging analysis",
      "Customer-wise transaction ledgers with invoice linking",
      "Automated credit limits and maximum credit day thresholds",
      "Visual RED / ORANGE / GREEN credit risk badge system",
      "Driver dispatch lock for customers exceeding credit ceilings",
      "Payment reminder logs via SMS and WhatsApp integration"
    ],
    businessBenefit: "Empowers traders to stop bad debts before delivery, identifying risky accounts and preserving business working capital.",
    icon: "ShieldAlert",
    stats: { primary: "85%", label: "Drop in Overdue Payments" }
  },
  {
    id: "reports",
    code: "L",
    title: "Reports & Analytics",
    category: "Analytics & Oversight",
    tagline: "Actionable business intelligence and executive summaries",
    summary: "Convert thousands of daily data points into strategic business insights, gross margin analytics, and exportable financial summaries.",
    features: [
      "Comprehensive trip yield and mortality variance reports",
      "Daily and monthly sales reports with customer breakdowns",
      "Customer ledger statements with aging buckets",
      "Driver performance, fuel efficiency, and speed reports",
      "Trip-wise and vehicle-wise expense analytics",
      "Net bird weight and cage retention summaries",
      "Overall business profitability and margin trend lines",
      "One-click export to PDF, Excel, and CSV formats"
    ],
    businessBenefit: "Eliminates weekend hours spent manually tallying registers, equipping owners with instant data for pricing and scaling.",
    icon: "BarChart3",
    stats: { primary: "1-Click", label: "Audited Ledger Export" }
  },
  {
    id: "challan",
    code: "M",
    title: "Delivery Challan & Financial Calculations",
    category: "Financial Control",
    tagline: "Precision weight deduction, rate calculation, and digital invoices",
    summary: "Maintain audit-compliant digital delivery challans with automated weight deductions, rate multiplications, and net transaction summaries.",
    features: [
      "Automated calculation of net weight (Gross minus empty cages)",
      "Purchase rate per kilogram application",
      "Total batch purchase cost computation",
      "Sales rate application and tiered wholesale pricing",
      "Delivery challan generation with QR code verification",
      "Transaction summaries with driver and customer copies",
      "Dispute-free digital documentation stored in cloud"
    ],
    businessBenefit: "Drastically reduces billing friction and calculation mistakes, establishing trust with both farm suppliers and wholesale buyers.",
    icon: "FileSpreadsheet",
    stats: { primary: "0.01 kg", label: "Calculation Precision" }
  },
  {
    id: "rbac",
    code: "N",
    title: "Employee & Role-Based Access Management",
    category: "Workforce & Compliance",
    tagline: "Granular multi-role security across web and mobile",
    summary: "A robust security framework ensuring that every stakeholder—from company owner to field lifter—only sees what they need to see.",
    features: [
      "Platform Administrator control panel",
      "Trader / Owner full financial access and system oversight",
      "Manager operational supervision and trip authorization",
      "Driver simplified mobile route and transfer interface",
      "Lifter crew schedule and wage tracking view",
      "Broker external portal for trip lot assignments",
      "Granular feature permissions and field-level masking",
      "Encrypted login credentials and activity audit logs"
    ],
    businessBenefit: "Guarantees ironclad business confidentiality, prevents internal rate leakage, and provides every employee with a clean, role-focused UI.",
    icon: "Lock",
    stats: { primary: "6 Distinct", label: "Specialized Roles" }
  }
];
