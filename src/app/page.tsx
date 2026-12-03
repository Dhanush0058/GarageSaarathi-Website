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
import { Reveal } from "@/components/Reveal";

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
      <section className="relative overflow-hidden border-b border-yellow-300 bg-gradient-to-b from-white via-yellow-50/55 to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-yellow-200/45 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="z9-animate-in lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400 bg-yellow-100/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-yellow-700" />
              Z9 Automotive • Smart Garage Platform
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-[3.35rem]">
              Garage Management Software for{" "}
              <span className="inline-block rounded-lg bg-yellow-300 px-2.5 py-0.5 text-black">
                Modern Workshops
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-amber-950 sm:text-lg">
              All-in-one Z9 Automotive platform to simplify digital job cards,
              GST billing, counter sales, spare parts inventory, CRM, staff
              payroll, and WhatsApp service alerts.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/#free-trial"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-extrabold text-black shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-md sm:text-base"
              >
                Start 7-Day Free Trial
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
              <Link
                href="/platform"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-yellow-400 bg-white px-6 py-3.5 text-sm font-extrabold text-black transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-50 hover:shadow-sm sm:text-base"
              >
                Open Z9 Web Platform
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-yellow-300/80 pt-6">
              <div>
                <p className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  60 sec
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-amber-950">
                  Digital Job Card
                </p>
              </div>
              <div>
                <p className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  +35%
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-amber-950">
                  Customer Retention
                </p>
              </div>
              <div>
                <p className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  100%
                </p>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-amber-950">
                  GST &amp; CA Ready
                </p>
              </div>
            </div>
          </div>

          {/* Live Platform Preview Card (White & Gold ONLY) */}
          <div className="z9-animate-in lg:col-span-6">
            <div className="z9-hero-shadow rounded-3xl border-2 border-yellow-400 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-yellow-200 pb-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-yellow-700">
                    Z9 Live Workshop Console
                  </p>
                  <h2 className="mt-0.5 text-lg font-black tracking-tight text-black">
                    Today&apos;s Bay Overview
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500 bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black">
                  <span className="h-2 w-2 rounded-full bg-black" />
                  Live Sync
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50/80 p-3.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-950">
                    Active Jobs
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-black">
                    18
                  </p>
                </div>
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50/80 p-3.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-950">
                    Today Revenue
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-black">
                    ₹64,850
                  </p>
                </div>
                <div className="rounded-2xl border border-yellow-300 bg-yellow-50/80 p-3.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-950">
                    Ready Delivery
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-black">
                    6
                  </p>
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
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-yellow-200 bg-white px-4 py-3 transition hover:border-yellow-400 hover:bg-yellow-50/40"
                  >
                    <div>
                      <p className="text-sm font-extrabold tracking-tight text-black">
                        {item.job} — {item.car}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-amber-950">
                        {item.service}
                      </p>
                    </div>
                    <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-xs font-extrabold text-black">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-yellow-400 px-4 py-3.5">
                <span className="text-xs font-extrabold text-black">
                  Try creating a live Job Card in Z9 Platform
                </span>
                <Link
                  href="/platform"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-black shadow-2xs transition hover:bg-yellow-50"
                >
                  Launch App <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-yellow-400 bg-yellow-100 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
              Core Platform Modules
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-black sm:text-4xl">
              All-in-One Garage Management Software for Your Workshop
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-amber-950">
              Replace disconnected paper registers, separate Excel sheets, and
              manual tracking with one unified Z9 Automotive workspace.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delayMs={idx * 40}>
                  <div className="group z9-card-shadow h-full rounded-2xl border border-yellow-300 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-yellow-500 hover:bg-yellow-50/45">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-500/30 bg-yellow-400 text-black transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold tracking-tight text-black">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-amber-950">
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKSHOP TYPES */}
      <section
        id="workshops"
        className="border-y border-yellow-300 bg-gradient-to-b from-yellow-50/80 via-yellow-50 to-yellow-50/80 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-black sm:text-4xl">
              Garage Software Built for Every Type of Automotive Workshop
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-amber-950">
              Choose workflows tailored specifically for your Z9 Automotive
              business model.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {workshopTypes.map((wt, idx) => {
              const Icon = wt.icon;
              return (
                <Reveal key={wt.name} delayMs={idx * 25}>
                  <div className="z9-card-shadow flex h-full flex-col items-center rounded-2xl border border-yellow-300 bg-white p-5 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-yellow-500 hover:bg-yellow-100/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-black shadow-2xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="mt-3.5 text-sm font-extrabold tracking-tight text-black">
                      {wt.name}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MANUAL VS Z9 AUTOMOTIVE COMPARISON */}
      <section id="comparison" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-black sm:text-4xl">
              Replace Manual Garage Work with a Digital Management System
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-amber-950">
              See how migrating to Z9 Automotive transforms your workshop&apos;s
              daily routines and boosts profitability.
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <div className="z9-card-shadow overflow-hidden rounded-2xl border-2 border-yellow-400 bg-white">
              <div className="grid grid-cols-1 border-b-2 border-yellow-400 bg-yellow-400 text-xs font-black uppercase tracking-wider text-black md:grid-cols-3">
                <div className="p-4 sm:px-6">Operational Area</div>
                <div className="p-4 sm:px-6">The Manual Way</div>
                <div className="p-4 sm:px-6">The Z9 Automotive Way</div>
              </div>
              {comparisonRows.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-1 border-b border-yellow-200 transition-colors last:border-b-0 hover:bg-yellow-50/40 md:grid-cols-3"
                >
                  <div className="p-4 font-extrabold tracking-tight text-black sm:px-6">
                    {row.area}
                  </div>
                  <div className="bg-yellow-50/50 p-4 text-sm leading-relaxed text-amber-950 sm:px-6">
                    {row.manual}
                  </div>
                  <div className="flex items-start gap-2.5 bg-white p-4 text-sm font-semibold leading-relaxed text-black sm:px-6">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-400">
                      <Check className="h-3.5 w-3.5 text-black" />
                    </span>
                    <span>{row.z9}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MULTI-BRANCH, WHATSAPP ALERTS & CA ACCESS HIGHLIGHTS */}
      <section className="border-y border-yellow-300 bg-yellow-50/80 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <Reveal>
            <div className="z9-card-shadow h-full rounded-2xl border-2 border-yellow-400 bg-white p-7 transition hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-black">
                <GitBranch className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-black tracking-tight text-black">
                Multi-Branch Centralized Control
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-amber-950">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Centralized Admin Control
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Inter-Branch Stock Transfers
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Branch-Wise Profit Reports
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="z9-card-shadow h-full rounded-2xl border-2 border-yellow-400 bg-white p-7 transition hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-black">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-black tracking-tight text-black">
                WhatsApp Alerts &amp; Retention
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-amber-950">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Live Job Status Shared Links
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Upcoming Service Reminders
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Birthday &amp; Anniversary Wishes
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="z9-card-shadow h-full rounded-2xl border-2 border-yellow-400 bg-white p-7 transition hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-black">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-black tracking-tight text-black">
                Finance, Payroll &amp; CA Access
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-amber-950">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Payments, Credit &amp; Expense Logs
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Attendance &amp; Payroll Automation
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-yellow-600" /> Direct CA Access GST Exports
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-yellow-400 bg-yellow-100 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-black">
              Simple Annual Pricing
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-black sm:text-4xl">
              Start with a 7-Day Free Trial
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-amber-950">
              Transparent plans designed for single-bay workshops to
              multi-branch automotive groups.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan, idx) => (
              <Reveal key={plan.name} delayMs={idx * 50}>
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border-2 p-8 transition-all duration-200 hover:-translate-y-1 ${
                    plan.featured
                      ? "z9-hero-shadow border-yellow-500 bg-gradient-to-b from-yellow-400 to-yellow-300"
                      : "z9-card-shadow border-yellow-300 bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-black tracking-tight text-black">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-black shadow-2xs">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-4xl font-black tracking-tight text-black">
                        {plan.price}
                      </span>
                      <span className="text-sm font-bold text-amber-950">
                        {plan.period}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-amber-950">
                      {plan.desc}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-yellow-500/30 pt-6">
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
                    className={`mt-8 block rounded-xl px-5 py-3.5 text-center text-sm font-extrabold transition-all duration-150 ${
                      plan.featured
                        ? "bg-white text-black shadow-xs hover:bg-yellow-50"
                        : "bg-yellow-400 text-black shadow-xs hover:bg-yellow-500"
                    }`}
                  >
                    Start 7-Day Free Trial
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + FREE TRIAL FORM */}
      <section
        id="free-trial"
        className="border-t border-yellow-300 bg-yellow-50/80 py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-black tracking-tight text-black">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-amber-950">
              Everything you need to know about deploying Z9 Automotive in your
              workshop.
            </p>
            <div className="mt-7">
              <FaqAccordion />
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <TrialLeadForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
