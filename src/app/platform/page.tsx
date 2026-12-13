"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bell,
  BellRing,
  CalendarCheck,
  Car,
  ChevronDown,
  ChevronLeft,
  ClipboardCheck,
  ClipboardList,
  Crown,
  FileSpreadsheet,
  Gauge,
  Home,
  Image as ImageIcon,
  Landmark,
  LayoutDashboard,
  Lock,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { Z9Logo } from "@/components/Z9Logo";
import {
  JobCardBuilder,
  type BuiltJobCard,
} from "@/components/JobCardBuilder";

type JobStatus =
  | "Queued"
  | "In Progress"
  | "Quality Check"
  | "Ready"
  | "Delivered";

interface JobCardItem {
  id: string;
  jobNumber: string;
  vehicleReg: string;
  vehicleModel: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  mechanicName: string;
  status: JobStatus;
  estimatedAmount: number;
}

const initialJobs: JobCardItem[] = [
  {
    id: "1",
    jobNumber: "Z9-4821",
    vehicleReg: "KA-01-MN-4421",
    vehicleModel: "Hyundai Creta SX",
    customerName: "Arjun Mehta",
    customerPhone: "+91 98450 11223",
    serviceType: "Periodic Service + Brake Pad",
    mechanicName: "Vikram S.",
    status: "In Progress",
    estimatedAmount: 8450,
  },
  {
    id: "2",
    jobNumber: "Z9-4822",
    vehicleReg: "MH-12-EV-9012",
    vehicleModel: "Tata Nexon EV Max",
    customerName: "Priya Nair",
    customerPhone: "+91 98220 33445",
    serviceType: "Battery Diagnostics & AC Service",
    mechanicName: "Imran K.",
    status: "Quality Check",
    estimatedAmount: 5200,
  },
  {
    id: "3",
    jobNumber: "Z9-4823",
    vehicleReg: "DL-04-AB-1189",
    vehicleModel: "Royal Enfield Classic 350",
    customerName: "Rohan Sharma",
    customerPhone: "+91 99100 55667",
    serviceType: "Full Engine Tune-up & Chain Kit",
    mechanicName: "Suresh P.",
    status: "Ready",
    estimatedAmount: 4100,
  },
  {
    id: "4",
    jobNumber: "Z9-4824",
    vehicleReg: "TN-09-CD-7740",
    vehicleModel: "Maruti Suzuki Swift",
    customerName: "Karthik R.",
    customerPhone: "+91 97900 88990",
    serviceType: "Clutch Overhaul & Wheel Alignment",
    mechanicName: "Vikram S.",
    status: "Queued",
    estimatedAmount: 11800,
  },
];

const inventorySeed = [
  {
    sku: "Z9-OIL-5W30",
    name: "Synthetic Engine Oil 5W-30 (4L)",
    category: "Lubricants",
    stock: 28,
    min: 10,
    price: 2450,
  },
  {
    sku: "Z9-BRK-FR02",
    name: "Ceramic Front Brake Pad Set",
    category: "Brakes",
    stock: 4,
    min: 6,
    price: 1850,
  },
  {
    sku: "Z9-FLT-AIR9",
    name: "High-Flow Air Filter Element",
    category: "Filters",
    stock: 19,
    min: 8,
    price: 680,
  },
  {
    sku: "Z9-BAT-AGM1",
    name: "12V AGM Automotive Battery",
    category: "Electrical",
    stock: 3,
    min: 5,
    price: 6200,
  },
];

const statusOrder: JobStatus[] = [
  "Queued",
  "In Progress",
  "Quality Check",
  "Ready",
  "Delivered",
];

type NavKey =
  | "dashboard"
  | "build-job"
  | "jobs"
  | "monitoring"
  | "exit-pass"
  | "test-drives"
  | "appointments"
  | "vehicles"
  | "inspections"
  | "services"
  | "inventory"
  | "gallery"
  | "payments"
  | "loans"
  | "billing"
  | "alerts"
  | "staff";

const workshopNav: { key: NavKey; label: string; icon: React.ElementType }[] = [
  { key: "jobs", label: "Job Cards", icon: ClipboardList },
  { key: "monitoring", label: "Service Monitoring", icon: Activity },
  { key: "exit-pass", label: "Vehicle Exit Pass", icon: ShieldCheck },
  { key: "test-drives", label: "Test Drives", icon: Gauge },
  { key: "appointments", label: "Appointments", icon: CalendarCheck },
  { key: "vehicles", label: "Vehicles", icon: Car },
  { key: "inspections", label: "Vehicle Inspections", icon: ClipboardCheck },
  { key: "services", label: "Services", icon: Wrench },
  { key: "inventory", label: "Inventory", icon: Package },
  { key: "gallery", label: "Media Gallery", icon: ImageIcon },
];

const financeNav: { key: NavKey; label: string; icon: React.ElementType }[] = [
  { key: "payments", label: "Payments & Finance", icon: Wallet },
  { key: "loans", label: "Loans & Credit", icon: Landmark },
  { key: "billing", label: "GST Billing & CA", icon: FileSpreadsheet },
  { key: "alerts", label: "WhatsApp Alerts", icon: BellRing },
];

export default function PlatformPage() {
  const [activeTab, setActiveTab] = useState<NavKey>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [workshopOpen, setWorkshopOpen] = useState(true);
  const [financeOpen, setFinanceOpen] = useState(true);
  const [branch, setBranch] = useState("Main Workspace • Bengaluru");
  const [jobs, setJobs] = useState<JobCardItem[]>(initialJobs);
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((j) => {
    const q = search.toLowerCase();
    return (
      j.jobNumber.toLowerCase().includes(q) ||
      j.vehicleReg.toLowerCase().includes(q) ||
      j.customerName.toLowerCase().includes(q) ||
      j.vehicleModel.toLowerCase().includes(q)
    );
  });

  const totalRevenue = jobs.reduce((acc, j) => acc + j.estimatedAmount, 0);
  const activeCount = jobs.filter((j) => j.status !== "Delivered").length;
  const readyCount = jobs.filter((j) => j.status === "Ready").length;
  const lowStockCount = inventorySeed.filter((i) => i.stock <= i.min).length;

  function handleAdvanceStatus(id: string) {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== id) return j;
        const idx = statusOrder.indexOf(j.status);
        const nextStatus = statusOrder[(idx + 1) % statusOrder.length];
        return { ...j, status: nextStatus };
      })
    );
  }

  function handleBuildJobCreate(built: BuiltJobCard) {
    const created: JobCardItem = {
      id: String(Date.now()),
      jobNumber: `Z9-${Math.floor(4825 + Math.random() * 500)}`,
      vehicleReg: built.vehicleReg,
      vehicleModel: built.vehicleModel,
      customerName: built.customerName,
      customerPhone: built.customerPhone,
      serviceType: built.serviceType,
      mechanicName: built.mechanicName,
      status: "Queued",
      estimatedAmount: built.estimatedAmount,
    };
    setJobs([created, ...jobs]);
    setActiveTab("jobs");
  }

  const allMobileTabs: { key: NavKey; label: string; icon: React.ElementType }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "build-job", label: "Build Job Card", icon: Plus },
    ...workshopNav,
    ...financeNav,
  ];

  return (
    <div className="flex min-h-screen bg-yellow-50/35 text-black">
      {/* PROFESSIONAL COLLAPSIBLE SIDEBAR (Gold & White ONLY) */}
      <aside
        className={`hidden shrink-0 flex-col justify-between border-r border-yellow-300 bg-white transition-all duration-200 lg:flex ${
          sidebarCollapsed ? "w-20 p-3" : "w-64 p-4"
        }`}
      >
        <div className="space-y-4 overflow-y-auto">
          {/* Logo & Collapse Toggle */}
          <div className="flex items-center justify-between border-b border-yellow-200 pb-3">
            {!sidebarCollapsed && (
              <Link href="/" className="block rounded-lg">
                <Z9Logo size="sm" variant="on-white" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((p) => !p)}
              aria-label="Toggle sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-yellow-300 bg-yellow-50 text-black transition hover:bg-yellow-200"
            >
              <ChevronLeft
                className={`h-4 w-4 transition-transform ${
                  sidebarCollapsed ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Dashboard Top Item */}
          <button
            type="button"
            onClick={() => setActiveTab("dashboard")}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-extrabold transition ${
              activeTab === "dashboard"
                ? "bg-yellow-400 text-black shadow-[0_0_18px_rgba(245,197,24,0.45)]"
                : "text-black hover:bg-yellow-50"
            }`}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            {!sidebarCollapsed && <span>Dashboard</span>}
          </button>

          {/* Workshop Collapsible Group */}
          <div>
            <button
              type="button"
              onClick={() => setWorkshopOpen((p) => !p)}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-black uppercase tracking-wider text-amber-950 hover:bg-yellow-50"
            >
              <span className="flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-yellow-600" />
                {!sidebarCollapsed && "Workshop"}
              </span>
              {!sidebarCollapsed && (
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    workshopOpen ? "" : "-rotate-90"
                  }`}
                />
              )}
            </button>

            {workshopOpen && (
              <div className="mt-1 space-y-0.5 pl-2">
                {workshopNav.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-yellow-400 font-extrabold text-black shadow-[0_0_14px_rgba(245,197,24,0.38)]"
                          : "text-amber-950 hover:bg-yellow-50 hover:text-black"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Finance Collapsible Group */}
          <div>
            <button
              type="button"
              onClick={() => setFinanceOpen((p) => !p)}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-black uppercase tracking-wider text-amber-950 hover:bg-yellow-50"
            >
              <span className="flex items-center gap-2">
                <Landmark className="h-3.5 w-3.5 text-yellow-600" />
                {!sidebarCollapsed && "Finance & CRM"}
              </span>
              {!sidebarCollapsed && (
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    financeOpen ? "" : "-rotate-90"
                  }`}
                />
              )}
            </button>

            {financeOpen && (
              <div className="mt-1 space-y-0.5 pl-2">
                {financeNav.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveTab(item.key)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-yellow-400 font-extrabold text-black shadow-[0_0_14px_rgba(245,197,24,0.38)]"
                          : "text-amber-950 hover:bg-yellow-50 hover:text-black"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Clean Back to Website link */}
        <Link
          href="/"
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-yellow-400 bg-yellow-50 py-2.5 text-xs font-extrabold text-black transition hover:bg-yellow-100"
        >
          <Home className="h-3.5 w-3.5 shrink-0" />
          {!sidebarCollapsed && <span>Back to Website</span>}
        </Link>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* TOP WORKSPACE HEADER (Modeled on reference topbar) */}
        <header className="sticky top-0 z-30 border-b border-yellow-300 bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link href="/" className="lg:hidden">
                <Z9Logo size="sm" variant="on-white" />
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black tracking-tight text-black sm:text-base">
                    Z9 Automotive Care Services
                  </span>
                  <Crown className="h-4 w-4 text-yellow-500 drop-shadow-[0_0_6px_rgba(245,197,24,0.6)]" />
                </div>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  aria-label="Select workshop branch"
                  className="bg-transparent text-xs font-semibold text-amber-950 outline-none"
                >
                  <option>Main Workspace • Bengaluru</option>
                  <option>Branch 02 • Indiranagar Bay</option>
                  <option>Branch 03 • Whitefield Hub</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-yellow-600" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search reg no, job #, customer..."
                  className="w-56 rounded-xl border border-yellow-300 bg-white py-2 pl-9 pr-3 text-xs font-semibold text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("build-job")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-3.5 py-2 text-xs font-extrabold text-black shadow-[0_0_20px_rgba(245,197,24,0.5)] transition hover:-translate-y-0.5 hover:bg-yellow-500"
              >
                <Plus className="h-4 w-4" />
                Build Job Card
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("alerts")}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-300 bg-white text-black transition hover:bg-yellow-50"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-yellow-500" />
              </button>

              <div className="hidden items-center gap-2 rounded-xl border border-yellow-300 bg-yellow-50 px-2.5 py-1.5 sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400 text-xs font-black text-black">
                  Z9
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-extrabold text-black">
                    Workshop Admin
                  </p>
                  <p className="flex items-center gap-1 text-[10px] font-bold text-amber-950">
                    <Lock className="h-2.5 w-2.5 text-yellow-600" />
                    Protected Session
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE / TABLET TAB BAR */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {allMobileTabs.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? "border-yellow-500 bg-yellow-400 text-black shadow-[0_0_12px_rgba(245,197,24,0.4)]"
                      : "border-yellow-300 bg-white text-black hover:bg-yellow-50"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {/* 3-STEP JOB CARD WORKSPACE */}
          {activeTab === "build-job" && (
            <JobCardBuilder
              onBack={() => setActiveTab("jobs")}
              onCreate={handleBuildJobCreate}
            />
          )}

          {/* KPI ROW ON DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 transition hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-950">
                    Active Job Cards
                  </span>
                  <Wrench className="h-5 w-5 text-yellow-600" />
                </div>
                <p className="mt-2.5 text-3xl font-black tracking-tight text-black">
                  {activeCount}
                </p>
              </div>

              <div className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 transition hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-950">
                    Estimated Pipeline
                  </span>
                  <ShoppingBag className="h-5 w-5 text-yellow-600" />
                </div>
                <p className="mt-2.5 text-3xl font-black tracking-tight text-black">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 transition hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-950">
                    Ready for Delivery
                  </span>
                  <Users className="h-5 w-5 text-yellow-600" />
                </div>
                <p className="mt-2.5 text-3xl font-black tracking-tight text-black">
                  {readyCount}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-yellow-500 bg-gradient-to-br from-yellow-400 to-yellow-300 p-5 shadow-[0_0_25px_rgba(245,197,24,0.45)] transition hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-black">
                    Low-Stock Alerts
                  </span>
                  <Package className="h-5 w-5 text-black" />
                </div>
                <p className="mt-2.5 text-3xl font-black tracking-tight text-black">
                  {lowStockCount} Parts
                </p>
              </div>
            </div>
          )}

          {/* DIGITAL JOB CARDS TABLE */}
          {(activeTab === "dashboard" || activeTab === "jobs") && (
            <section className="z9-card-shadow mt-6 rounded-2xl border border-yellow-300 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black tracking-tight text-black">
                    Digital Job Cards
                  </h2>
                  <p className="text-xs font-medium text-amber-950">
                    Click any status pill to advance bay progress or open the 3-step Job Card Workspace.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-extrabold text-black">
                    {filteredJobs.length} Records
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab("build-job")}
                    className="inline-flex items-center gap-1 rounded-xl bg-yellow-400 px-3.5 py-1.5 text-xs font-extrabold text-black shadow-[0_0_14px_rgba(245,197,24,0.4)] hover:bg-yellow-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New Job Card
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-yellow-300 bg-yellow-100/90 text-[11px] font-black uppercase tracking-wider text-black">
                      <th className="rounded-tl-xl p-3.5">Job #</th>
                      <th className="p-3.5">Vehicle</th>
                      <th className="p-3.5">Customer</th>
                      <th className="p-3.5">Service</th>
                      <th className="p-3.5">Mechanic</th>
                      <th className="p-3.5">Estimate</th>
                      <th className="rounded-tr-xl p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map((job) => (
                      <tr
                        key={job.id}
                        className="border-b border-yellow-200/80 transition-colors last:border-b-0 hover:bg-yellow-50/70"
                      >
                        <td className="p-3.5 font-extrabold text-black">
                          {job.jobNumber}
                        </td>
                        <td className="p-3.5">
                          <p className="font-bold text-black">
                            {job.vehicleReg}
                          </p>
                          <p className="text-xs text-amber-950">
                            {job.vehicleModel}
                          </p>
                        </td>
                        <td className="p-3.5">
                          <p className="font-bold text-black">
                            {job.customerName}
                          </p>
                          <p className="text-xs text-amber-950">
                            {job.customerPhone}
                          </p>
                        </td>
                        <td className="p-3.5 text-xs font-semibold text-black">
                          {job.serviceType}
                        </td>
                        <td className="p-3.5 text-xs font-bold text-amber-950">
                          {job.mechanicName}
                        </td>
                        <td className="p-3.5 font-extrabold text-black">
                          ₹{job.estimatedAmount.toLocaleString("en-IN")}
                        </td>
                        <td className="p-3.5">
                          <button
                            type="button"
                            onClick={() => handleAdvanceStatus(job.id)}
                            className="rounded-full border border-yellow-500 bg-yellow-400 px-3.5 py-1 text-xs font-extrabold text-black shadow-[0_0_12px_rgba(245,197,24,0.35)] transition hover:bg-yellow-500"
                          >
                            {job.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* INVENTORY */}
          {(activeTab === "dashboard" || activeTab === "inventory") && (
            <section className="z9-card-shadow mt-6 rounded-2xl border border-yellow-300 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-black tracking-tight text-black">
                Spare Parts Inventory &amp; Low-Stock Alerts
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {inventorySeed.map((part) => {
                  const isLow = part.stock <= part.min;
                  return (
                    <div
                      key={part.sku}
                      className={`rounded-2xl border p-4 transition hover:-translate-y-0.5 ${
                        isLow
                          ? "border-2 border-yellow-500 bg-yellow-100/90 shadow-[0_0_16px_rgba(245,197,24,0.3)]"
                          : "border-yellow-300 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold tracking-wide text-amber-950">
                          {part.sku}
                        </span>
                        {isLow && (
                          <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-[10px] font-extrabold text-black">
                            LOW STOCK
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm font-extrabold leading-snug text-black">
                        {part.name}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-yellow-200 pt-2.5 text-xs font-extrabold text-black">
                        <span>Qty: {part.stock}</span>
                        <span>₹{part.price}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* OTHER WORKSHOP & FINANCE MODULES */}
          {activeTab !== "dashboard" &&
            activeTab !== "jobs" &&
            activeTab !== "inventory" &&
            activeTab !== "build-job" && (
              <section className="z9-card-shadow rounded-2xl border-2 border-yellow-400 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full border border-yellow-400 bg-yellow-100 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-black">
                      Z9 Module Active
                    </span>
                    <h2 className="mt-2 text-xl font-black tracking-tight text-black">
                      {
                        allMobileTabs.find((t) => t.key === activeTab)
                          ?.label
                      }
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("build-job")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-extrabold text-black shadow-[0_0_16px_rgba(245,197,24,0.45)] hover:bg-yellow-500"
                  >
                    <Plus className="h-4 w-4" />
                    Open Job Card Workspace
                  </button>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-amber-950">
                  Manage {allMobileTabs.find((t) => t.key === activeTab)?.label.toLowerCase()} for{" "}
                  <strong>{branch}</strong> with encrypted workshop isolation, real-time bay updates, and instant GST/CA export support.
                </p>
              </section>
            )}
        </main>
      </div>
    </div>
  );
}
