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

  return (
    <div className="flex min-h-screen bg-white text-black">
      {/* SIDEBAR (Gold & White ONLY) */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r-2 border-yellow-300 bg-yellow-50 p-5 lg:flex">
        <div>
          <Link href="/" className="block">
            <Z9Logo size="sm" variant="on-white" />
          </Link>
          <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-yellow-700">
            Smart Workshop Platform
          </p>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-extrabold transition ${
                    active
                      ? "bg-yellow-400 text-black shadow-sm"
                      : "bg-white text-black hover:bg-yellow-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 rounded-2xl border-2 border-yellow-400 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-black">
            <Database className="h-4 w-4 text-yellow-600" />
            Dual-DB Architecture
          </div>
          <p className="text-xs font-medium text-amber-950">
            Supabase (Auth + RLS) &amp; Convex (Real-Time Sync) ready.
          </p>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-yellow-400 bg-yellow-50 py-1.5 text-xs font-bold text-black hover:bg-yellow-100"
          >
            <Home className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-yellow-300 bg-white px-6 py-4">
          <div>
            <h1 className="text-xl font-black text-black">
              Z9 Automotive — Workshop Console
            </h1>
            <p className="text-xs font-semibold text-amber-950">
              Main Branch • Bengaluru • Real-Time Bay &amp; Billing Operations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-yellow-600" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search reg no, job #, customer..."
                className="w-56 rounded-xl border-2 border-yellow-300 bg-white py-2 pl-9 pr-3 text-xs font-semibold text-black outline-none focus:border-yellow-500 sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-extrabold text-black shadow-sm hover:bg-yellow-500"
            >
              <Plus className="h-4 w-4" />
              New Job Card
            </button>
          </div>
        </header>

        <main className="flex-1 bg-yellow-50/40 p-6">
          {/* KPI ROW */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border-2 border-yellow-300 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-950">
                  Active Job Cards
                </span>
                <Wrench className="h-5 w-5 text-yellow-600" />
              </div>
              <p className="mt-2 text-3xl font-black text-black">
                {activeCount}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-yellow-300 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-950">
                  Estimated Pipeline
                </span>
                <ShoppingBag className="h-5 w-5 text-yellow-600" />
              </div>
              <p className="mt-2 text-3xl font-black text-black">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-yellow-300 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-amber-950">
                  Ready for Delivery
                </span>
                <Users className="h-5 w-5 text-yellow-600" />
              </div>
              <p className="mt-2 text-3xl font-black text-black">
                {readyCount}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-yellow-400 bg-yellow-400 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-black">
                  Low-Stock Alerts
                </span>
                <Package className="h-5 w-5 text-black" />
              </div>
              <p className="mt-2 text-3xl font-black text-black">
                {lowStockCount} Parts
              </p>
            </div>
          </div>

          {/* JOB CARDS TABLE */}
          {(activeTab === "dashboard" || activeTab === "jobs") && (
            <section className="mt-8 rounded-2xl border-2 border-yellow-300 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-black">
                  Digital Job Cards (Click Status to Advance)
                </h2>
                <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-bold text-black">
                  {filteredJobs.length} Records
                </span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-yellow-300 bg-yellow-100 text-xs font-extrabold uppercase text-black">
                      <th className="p-3">Job #</th>
                      <th className="p-3">Vehicle</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Service</th>
                      <th className="p-3">Mechanic</th>
                      <th className="p-3">Estimate</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map((job) => (
                      <tr
                        key={job.id}
                        className="border-b border-yellow-200 hover:bg-yellow-50/70"
                      >
                        <td className="p-3 font-extrabold text-black">
                          {job.jobNumber}
                        </td>
                        <td className="p-3">
                          <p className="font-bold text-black">
                            {job.vehicleReg}
                          </p>
                          <p className="text-xs text-amber-950">
                            {job.vehicleModel}
                          </p>
                        </td>
                        <td className="p-3">
                          <p className="font-bold text-black">
                            {job.customerName}
                          </p>
                          <p className="text-xs text-amber-950">
                            {job.customerPhone}
                          </p>
                        </td>
                        <td className="p-3 text-xs font-semibold text-black">
                          {job.serviceType}
                        </td>
                        <td className="p-3 text-xs font-bold text-amber-950">
                          {job.mechanicName}
                        </td>
                        <td className="p-3 font-extrabold text-black">
                          ₹{job.estimatedAmount.toLocaleString("en-IN")}
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={() => handleAdvanceStatus(job.id)}
                            className="rounded-full border border-yellow-500 bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black transition hover:bg-yellow-500"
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
            <section className="mt-8 rounded-2xl border-2 border-yellow-300 bg-white p-6">
              <h2 className="text-lg font-black text-black">
                Spare Parts Inventory &amp; Low-Stock Alerts
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {inventorySeed.map((part) => {
                  const isLow = part.stock <= part.min;
                  return (
                    <div
                      key={part.sku}
                      className={`rounded-xl border-2 p-4 ${
                        isLow
                          ? "border-yellow-500 bg-yellow-100"
                          : "border-yellow-300 bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-950">
                          {part.sku}
                        </span>
                        {isLow && (
                          <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-extrabold text-black">
                            LOW STOCK
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm font-extrabold text-black">
                        {part.name}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-xs font-bold text-black">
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
            <section className="mt-8 rounded-2xl border-2 border-yellow-400 bg-white p-8">
              <h2 className="text-xl font-black text-black">
                {activeTab === "billing"
                  ? "GST Billing & CA Export Center"
                  : "Automated WhatsApp Service Alerts"}
              </h2>
              <p className="mt-2 text-sm text-amber-950">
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
          <div className="w-full max-w-lg rounded-3xl border-2 border-yellow-400 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-3">
              <h3 className="text-lg font-black text-black">
                Create Digital Job Card
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-lg border border-yellow-300 p-1.5 text-black hover:bg-yellow-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder="Vehicle Reg (e.g. KA-05-ZZ-9999)"
                value={newJob.vehicleReg}
                onChange={(e) =>
                  setNewJob({ ...newJob, vehicleReg: e.target.value })
                }
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <input
                required
                placeholder="Vehicle Model (e.g. Honda City)"
                value={newJob.vehicleModel}
                onChange={(e) =>
                  setNewJob({ ...newJob, vehicleModel: e.target.value })
                }
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <input
                required
                placeholder="Customer Name"
                value={newJob.customerName}
                onChange={(e) =>
                  setNewJob({ ...newJob, customerName: e.target.value })
                }
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <input
                required
                placeholder="Customer Phone"
                value={newJob.customerPhone}
                onChange={(e) =>
                  setNewJob({ ...newJob, customerPhone: e.target.value })
                }
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <input
                required
                placeholder="Service Type"
                value={newJob.serviceType}
                onChange={(e) =>
                  setNewJob({ ...newJob, serviceType: e.target.value })
                }
                className="sm:col-span-2 rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <input
                required
                placeholder="Assigned Mechanic"
                value={newJob.mechanicName}
                onChange={(e) =>
                  setNewJob({ ...newJob, mechanicName: e.target.value })
                }
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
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
                className="rounded-lg border-2 border-yellow-300 bg-white px-3 py-2 text-sm text-black outline-none focus:border-yellow-500"
              />
              <button
                type="submit"
                className="sm:col-span-2 mt-2 rounded-xl bg-yellow-400 py-3 text-sm font-extrabold text-black hover:bg-yellow-500"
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
