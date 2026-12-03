"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BellRing,
  ClipboardList,
  Database,
  FileSpreadsheet,
  Home,
  LayoutDashboard,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Z9Logo } from "@/components/Z9Logo";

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

type TabKey = "dashboard" | "jobs" | "inventory" | "billing" | "alerts";

export default function PlatformPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [jobs, setJobs] = useState<JobCardItem[]>(initialJobs);
  const [search, setSearch] = useState("");
  const [showNewModal, setShowNewModal] = useState(false);
  const [newJob, setNewJob] = useState({
    vehicleReg: "",
    vehicleModel: "",
    customerName: "",
    customerPhone: "",
    serviceType: "",
    mechanicName: "Vikram S.",
    estimatedAmount: "3500",
  });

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

  function handleCreateJob(e: React.FormEvent) {
    e.preventDefault();
    const created: JobCardItem = {
      id: String(Date.now()),
      jobNumber: `Z9-${Math.floor(4825 + Math.random() * 500)}`,
      vehicleReg: newJob.vehicleReg.toUpperCase(),
      vehicleModel: newJob.vehicleModel,
      customerName: newJob.customerName,
      customerPhone: newJob.customerPhone,
      serviceType: newJob.serviceType,
      mechanicName: newJob.mechanicName,
      status: "Queued",
      estimatedAmount: Number(newJob.estimatedAmount) || 0,
    };
    setJobs([created, ...jobs]);
    setShowNewModal(false);
    setNewJob({
      vehicleReg: "",
      vehicleModel: "",
      customerName: "",
      customerPhone: "",
      serviceType: "",
      mechanicName: "Vikram S.",
      estimatedAmount: "3500",
    });
  }

  const navItems: { key: TabKey; label: string; icon: React.ElementType }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "jobs", label: "Digital Job Cards", icon: ClipboardList },
    { key: "inventory", label: "Spare Parts Inventory", icon: Package },
    { key: "billing", label: "GST Billing & CA", icon: FileSpreadsheet },
    { key: "alerts", label: "WhatsApp Alerts", icon: BellRing },
  ];

  const modalInputClass =
    "rounded-xl border border-yellow-300 bg-white px-3.5 py-2.5 text-sm font-medium text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200";

  return (
    <div className="flex min-h-screen bg-white text-black">
      {/* DESKTOP SIDEBAR (Gold & White ONLY) */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-yellow-300 bg-yellow-50/75 p-5 lg:flex">
        <div>
          <Link href="/" className="block rounded-lg">
            <Z9Logo size="sm" variant="on-white" />
          </Link>
          <p className="mt-2.5 text-[11px] font-black uppercase tracking-widest text-yellow-700">
            Smart Workshop Platform
          </p>

          <nav className="mt-8 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-extrabold transition-all duration-150 ${
                    active
                      ? "bg-yellow-400 text-black shadow-xs"
                      : "bg-white text-black hover:bg-yellow-100"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="z9-card-shadow space-y-3 rounded-2xl border border-yellow-400 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-black">
            <Database className="h-4 w-4 text-yellow-600" />
            Dual-DB Architecture
          </div>
          <p className="text-xs leading-relaxed font-medium text-amber-950">
            Supabase (Auth + RLS) &amp; Convex (Real-Time Sync) ready.
          </p>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-yellow-400 bg-yellow-50 py-2 text-xs font-extrabold text-black transition hover:bg-yellow-100"
          >
            <Home className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-yellow-300 bg-white px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link href="/" className="lg:hidden">
                <Z9Logo size="sm" variant="on-white" />
              </Link>
              <div>
                <h1 className="text-lg font-black tracking-tight text-black sm:text-xl">
                  Z9 Automotive — Workshop Console
                </h1>
                <p className="text-xs font-semibold text-amber-950">
                  Main Branch • Bengaluru • Real-Time Bay &amp; Billing Operations
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-yellow-600" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search reg no, job #, customer..."
                  className="w-full rounded-xl border border-yellow-300 bg-white py-2 pl-9 pr-3 text-xs font-semibold text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 sm:w-64"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowNewModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2.5 text-xs font-extrabold text-black shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-500"
              >
                <Plus className="h-4 w-4" />
                New Job Card
              </button>
            </div>
          </div>

          {/* MOBILE / TABLET TAB BAR */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? "border-yellow-500 bg-yellow-400 text-black"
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

        <main className="flex-1 bg-yellow-50/45 p-4 sm:p-6">
          {/* KPI ROW */}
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

            <div className="z9-card-shadow rounded-2xl border-2 border-yellow-500 bg-gradient-to-br from-yellow-400 to-yellow-300 p-5 transition hover:-translate-y-0.5">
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

          {/* JOB CARDS TABLE */}
          {(activeTab === "dashboard" || activeTab === "jobs") && (
            <section className="z9-card-shadow mt-8 rounded-2xl border border-yellow-300 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-black tracking-tight text-black">
                  Digital Job Cards (Click Status to Advance)
                </h2>
                <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-extrabold text-black">
                  {filteredJobs.length} Records
                </span>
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
                            className="rounded-full border border-yellow-500 bg-yellow-400 px-3.5 py-1 text-xs font-extrabold text-black shadow-2xs transition hover:bg-yellow-500"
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
            <section className="z9-card-shadow mt-8 rounded-2xl border border-yellow-300 bg-white p-5 sm:p-6">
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
                          ? "border-2 border-yellow-500 bg-yellow-100/90"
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

          {/* BILLING / ALERTS TABS */}
          {(activeTab === "billing" || activeTab === "alerts") && (
            <section className="z9-card-shadow mt-8 rounded-2xl border-2 border-yellow-400 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-black tracking-tight text-black">
                {activeTab === "billing"
                  ? "GST Billing & CA Export Center"
                  : "Automated WhatsApp Service Alerts"}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-amber-950">
                {activeTab === "billing"
                  ? "Generate 18% GST-compliant tax invoices, counter sale receipts, and monthly GSTR-1 Excel exports directly from your Supabase PostgreSQL ledger."
                  : "Send live job-card tracking links, digital estimates, and 90-day service reminders automatically via WhatsApp."}
              </p>
            </section>
          )}
        </main>
      </div>

      {/* NEW JOB CARD MODAL */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-yellow-950/30 p-4 backdrop-blur-xs">
          <div className="z9-hero-shadow w-full max-w-lg rounded-3xl border-2 border-yellow-400 bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-3.5">
              <h3 className="text-lg font-black tracking-tight text-black">
                Create Digital Job Card
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="Close modal"
                className="rounded-xl border border-yellow-300 p-1.5 text-black transition hover:bg-yellow-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <input
                required
                placeholder="Vehicle Reg (e.g. KA-05-ZZ-9999)"
                value={newJob.vehicleReg}
                onChange={(e) =>
                  setNewJob({ ...newJob, vehicleReg: e.target.value })
                }
                className={modalInputClass}
              />
              <input
                required
                placeholder="Vehicle Model (e.g. Honda City)"
                value={newJob.vehicleModel}
                onChange={(e) =>
                  setNewJob({ ...newJob, vehicleModel: e.target.value })
                }
                className={modalInputClass}
              />
              <input
                required
                placeholder="Customer Name"
                value={newJob.customerName}
                onChange={(e) =>
                  setNewJob({ ...newJob, customerName: e.target.value })
                }
                className={modalInputClass}
              />
              <input
                required
                placeholder="Customer Phone"
                value={newJob.customerPhone}
                onChange={(e) =>
                  setNewJob({ ...newJob, customerPhone: e.target.value })
                }
                className={modalInputClass}
              />
              <input
                required
                placeholder="Service Type"
                value={newJob.serviceType}
                onChange={(e) =>
                  setNewJob({ ...newJob, serviceType: e.target.value })
                }
                className={`sm:col-span-2 ${modalInputClass}`}
              />
              <input
                required
                placeholder="Assigned Mechanic"
                value={newJob.mechanicName}
                onChange={(e) =>
                  setNewJob({ ...newJob, mechanicName: e.target.value })
                }
                className={modalInputClass}
              />
              <input
                required
                type="number"
                min={0}
                placeholder="Estimated Amount (₹)"
                value={newJob.estimatedAmount}
                onChange={(e) =>
                  setNewJob({ ...newJob, estimatedAmount: e.target.value })
                }
                className={modalInputClass}
              />
              <button
                type="submit"
                className="sm:col-span-2 mt-2 rounded-xl bg-yellow-400 py-3.5 text-sm font-extrabold text-black shadow-sm transition hover:bg-yellow-500"
              >
                Create Job Card
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
