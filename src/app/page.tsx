import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BatteryCharging,
  BellRing,
  Bike,
  Building2,
  Car,
  Check,
  ClipboardList,
  CreditCard,
  FileSpreadsheet,
  GitBranch,
  Layers,
  MessageSquare,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TrialLeadForm } from "@/components/TrialLeadForm";
import { FaqAccordion } from "@/components/FaqAccordion";

const coreFeatures = [
  {
    icon: ClipboardList,
    title: "Digital Job Cards",
    desc: "Create, manage, and track professional repair orders digitally in under a minute with photo inspection.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    desc: "Monitor workshop operations with live analytics, daily revenues, bay status, and active mechanics.",
  },
  {
    icon: ShoppingBag,
    title: "Counter Sales",
    desc: "Sell spare parts, lubricants, and accessories directly to walk-in clients without opening a job card.",
  },
  {
    icon: Package,
    title: "Inventory Management",
    desc: "Track spare parts stock levels in real time, set low-stock alerts, and manage vendor purchase orders.",
  },
  {
    icon: Users,
    title: "Garage CRM",
    desc: "Centralize customer profiles, vehicle service histories, inquiries, bookings, and retention campaigns.",
  },
  {
    icon: CreditCard,
    title: "Staff & Payroll",
    desc: "Track mechanic check-in/check-out times, leaves, incentives, and calculate monthly salaries automatically.",
  },
  {
    icon: BellRing,
    title: "Service Alerts",
    desc: "Send automated service reminders, job updates, and invoice links directly to customer WhatsApp.",
  },
  {
    icon: FileSpreadsheet,
    title: "Reports & Analytics",
    desc: "Export GST billing summaries, sales logs, and mechanic productivity metrics in Excel for your CA.",
  },
];

const workshopTypes = [
  { icon: Car, name: "Car Garages" },
  { icon: Bike, name: "Bike Workshops" },
  { icon: Zap, name: "EV Garages" },
  { icon: Truck, name: "Truck Workshops" },
  { icon: Layers, name: "Fleet Workshops" },
  { icon: Sparkles, name: "Car Detailing" },
  { icon: Wrench, name: "Tyre Shops" },
  { icon: BatteryCharging, name: "Battery Shops" },
  { icon: GitBranch, name: "Multi-Branch Garages" },
  { icon: Building2, name: "Independent Garages" },
];

const comparisonRows = [
  {
    area: "Job Card Management",
    manual: "Handwritten paper slips that get lost or oil-stained",
    z9: "Instant digital job cards with vehicle photos & mechanic tracking",
  },
  {
    area: "GST Billing & Invoicing",
    manual: "Manual calculator errors and delayed invoice preparation",
    z9: "1-click GST-compliant estimates, tax invoices & payment receipts",
  },
  {
    area: "Spare Parts Inventory",
    manual: "Guesswork stock counts leading to dead stock or shortages",
    z9: "Live stock tracking, SKU lookup & automated low-stock alerts",
  },
  {
    area: "Customer Follow-ups",
    manual: "Forgotten service due dates and zero repeat reminders",
    z9: "Automated WhatsApp service reminders boosting retention by 35%",
  },
  {
    area: "Multi-Branch Visibility",
    manual: "Calling branch managers every evening for daily totals",
    z9: "Centralized real-time dashboard across every workshop branch",
  },
];

const pricingPlans = [
  {
    name: "Lite",
    price: "₹4,999",
    period: "/year",
    desc: "Ideal for independent bike & car repair shops starting digital operations.",
    featured: false,
    features: [
      "1 Workshop Branch & 2 Staff Logins",
      "Unlimited Digital Job Cards",
      "GST Billing & Estimates",
      "Basic Spare Parts Inventory",
      "Customer & Vehicle History",
    ],
  },
  {
    name: "Professional",
    price: "₹8,999",
    period: "/year",
    desc: "Most popular for growing multi-bay garages wanting full automation.",
    featured: true,
    features: [
      "Up to 10 Staff & Mechanic Logins",
      "Digital Vehicle Inspection & Gate Pass",
      "Counter Sales & Vendor Management",
      "WhatsApp Service Alerts & CRM",
      "Staff Attendance, Payroll & CA Reports",
    ],
  },
  {
    name: "Enterprise Multi-Branch",
    price: "₹14,999",
    period: "/year",
    desc: "Built for multi-branch automotive networks and fleet workshops.",
    featured: false,
    features: [
      "Centralized Multi-Branch Control",
      "Inter-Branch Stock Transfers",
      "Role-Based Access & Audit Logs",
      "Dedicated Onboarding & Priority Support",
      "Supabase + Convex Real-Time Sync",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />

      {/* HERO SECTION */}
      <section className="border-b-2 border-yellow-300 bg-gradient-to-b from-white via-yellow-50/60 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-yellow-400 bg-yellow-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black">
              <Sparkles className="h-4 w-4 text-yellow-600" />
              Z9 Automotive • Smart Garage Platform
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-black sm:text-5xl lg:text-6xl">
              Garage Management Software for{" "}
              <span className="bg-yellow-300 px-2 py-0.5 text-black">
                Modern Workshops
              </span>
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-amber-950">
              All-in-one Z9 Automotive platform to simplify digital job cards,
              GST billing, counter sales, spare parts inventory, CRM, staff
              payroll, and WhatsApp service alerts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#free-trial"
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-base font-extrabold text-black shadow-md transition hover:bg-yellow-500"
              >
                Start 7-Day Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/platform"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-yellow-400 bg-white px-6 py-3.5 text-base font-extrabold text-black transition hover:bg-yellow-50"
              >
                Open Z9 Web Platform
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-yellow-300 pt-6">
              <div>
                <p className="text-2xl font-black text-black">60 sec</p>
                <p className="text-xs font-semibold text-amber-950">
                  Digital Job Card
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-black">+35%</p>
                <p className="text-xs font-semibold text-amber-950">
                  Customer Retention
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-black">100%</p>
                <p className="text-xs font-semibold text-amber-950">
                  GST &amp; CA Ready
                </p>
              </div>
            </div>
          </div>

          {/* Live Platform Preview Card (White & Gold ONLY) */}
          <div className="rounded-3xl border-2 border-yellow-400 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-yellow-700">
                  Z9 Live Workshop Console
                </p>
                <h2 className="text-lg font-black text-black">
                  Today&apos;s Bay Overview
                </h2>
              </div>
              <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black">
                Live Sync
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-3">
                <p className="text-xs font-bold text-amber-950">Active Jobs</p>
                <p className="mt-1 text-2xl font-black text-black">18</p>
              </div>
              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-3">
                <p className="text-xs font-bold text-amber-950">Today Revenue</p>
                <p className="mt-1 text-2xl font-black text-black">₹64,850</p>
              </div>
              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-3">
                <p className="text-xs font-bold text-amber-950">Ready Delivery</p>
                <p className="mt-1 text-2xl font-black text-black">6</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  job: "Z9-4821",
                  car: "Hyundai Creta • KA-01-MN-4421",
                  service: "Periodic Service + Brake Pad",
                  status: "In Progress",
                },
                {
                  job: "Z9-4822",
                  car: "Tata Nexon EV • MH-12-EV-9012",
                  service: "Battery Diagnostics & AC",
                  status: "Quality Check",
                },
                {
                  job: "Z9-4823",
                  car: "Royal Enfield 350 • DL-04-AB-1189",
                  service: "Full Engine Tune-up",
                  status: "Ready",
                },
              ].map((item) => (
                <div
                  key={item.job}
                  className="flex items-center justify-between rounded-xl border border-yellow-300 bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-extrabold text-black">
                      {item.job} — {item.car}
                    </p>
                    <p className="text-xs font-medium text-amber-950">
                      {item.service}
                    </p>
                  </div>
                  <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-bold text-black">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-yellow-400 px-4 py-3">
              <span className="text-xs font-extrabold text-black">
                Try creating a live Job Card in Z9 Platform
              </span>
              <Link
                href="/platform"
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-extrabold text-black hover:bg-yellow-50"
              >
                Launch App <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-yellow-400 bg-yellow-100 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
              Core Platform Modules
            </span>
            <h2 className="mt-4 text-3xl font-black text-black sm:text-4xl">
              All-in-One Garage Management Software for Your Workshop
            </h2>
            <p className="mt-3 text-base text-amber-950">
              Replace disconnected paper registers, separate Excel sheets, and
              manual tracking with one unified Z9 Automotive workspace.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group rounded-2xl border-2 border-yellow-300 bg-white p-6 transition hover:-translate-y-1 hover:border-yellow-500 hover:bg-yellow-50/50 hover:shadow-md"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-black">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-amber-950">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKSHOP TYPES */}
      <section id="workshops" className="border-y-2 border-yellow-300 bg-yellow-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black text-black sm:text-4xl">
              Garage Software Built for Every Type of Automotive Workshop
            </h2>
            <p className="mt-3 text-base text-amber-950">
              Choose workflows tailored specifically for your Z9 Automotive
              business model.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {workshopTypes.map((wt) => {
              const Icon = wt.icon;
              return (
                <div
                  key={wt.name}
                  className="flex flex-col items-center rounded-2xl border-2 border-yellow-300 bg-white p-5 text-center transition hover:border-yellow-500 hover:bg-yellow-100/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-extrabold text-black">
                    {wt.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MANUAL VS Z9 AUTOMOTIVE COMPARISON */}
      <section id="comparison" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black text-black sm:text-4xl">
              Replace Manual Garage Work with a Digital Management System
            </h2>
            <p className="mt-3 text-base text-amber-950">
              See how migrating to Z9 Automotive transforms your workshop&apos;s
              daily routines and boosts profitability.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border-2 border-yellow-400 bg-white shadow-sm">
            <div className="grid grid-cols-1 border-b-2 border-yellow-400 bg-yellow-400 font-extrabold text-black md:grid-cols-3">
              <div className="p-4">Operational Area</div>
              <div className="p-4">The Manual Way</div>
              <div className="p-4">The Z9 Automotive Way</div>
            </div>
            {comparisonRows.map((row) => (
              <div
                key={row.area}
                className="grid grid-cols-1 border-b border-yellow-200 last:border-b-0 md:grid-cols-3"
              >
                <div className="p-4 font-extrabold text-black">
                  {row.area}
                </div>
                <div className="bg-yellow-50/40 p-4 text-sm text-amber-950">
                  {row.manual}
                </div>
                <div className="flex items-start gap-2 bg-white p-4 text-sm font-semibold text-black">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
                  <span>{row.z9}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MULTI-BRANCH, WHATSAPP ALERTS & CA ACCESS HIGHLIGHTS */}
      <section className="border-y-2 border-yellow-300 bg-yellow-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-2xl border-2 border-yellow-400 bg-white p-7">
            <GitBranch className="h-8 w-8 text-yellow-600" />
            <h3 className="mt-4 text-xl font-black text-black">
              Multi-Branch Centralized Control
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-amber-950">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Centralized Admin Control
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Inter-Branch Stock Transfers
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Branch-Wise Profit Reports
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-yellow-400 bg-white p-7">
            <MessageSquare className="h-8 w-8 text-yellow-600" />
            <h3 className="mt-4 text-xl font-black text-black">
              WhatsApp Alerts &amp; Retention
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-amber-950">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Live Job Status Shared Links
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Upcoming Service Reminders
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Birthday &amp; Anniversary Wishes
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-yellow-400 bg-white p-7">
            <ShieldCheck className="h-8 w-8 text-yellow-600" />
            <h3 className="mt-4 text-xl font-black text-black">
              Finance, Payroll &amp; CA Access
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-amber-950">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Payments, Credit &amp; Expense Logs
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Attendance &amp; Payroll Automation
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow-600" /> Direct CA Access GST Exports
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-yellow-400 bg-yellow-100 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
              Simple Annual Pricing
            </span>
            <h2 className="mt-4 text-3xl font-black text-black sm:text-4xl">
              Start with a 7-Day Free Trial
            </h2>
            <p className="mt-3 text-base text-amber-950">
              Transparent plans designed for single-bay workshops to
              multi-branch automotive groups.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border-2 p-8 ${
                  plan.featured
                    ? "border-yellow-500 bg-yellow-400 shadow-xl"
                    : "border-yellow-300 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black text-black">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-black">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-black">
                      {plan.price}
                    </span>
                    <span className="text-sm font-bold text-amber-950">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-amber-950">
                    {plan.desc}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm font-semibold text-black"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-black" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/#free-trial"
                  className={`mt-8 block rounded-xl px-5 py-3 text-center text-sm font-extrabold transition ${
                    plan.featured
                      ? "bg-white text-black hover:bg-yellow-50"
                      : "bg-yellow-400 text-black hover:bg-yellow-500"
                  }`}
                >
                  Start 7-Day Free Trial
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + FREE TRIAL FORM */}
      <section
        id="free-trial"
        className="border-t-2 border-yellow-300 bg-yellow-50 py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-black text-black">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-amber-950">
              Everything you need to know about deploying Z9 Automotive in your
              workshop.
            </p>
            <div className="mt-6">
              <FaqAccordion />
            </div>
          </div>

          <div>
            <TrialLeadForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
