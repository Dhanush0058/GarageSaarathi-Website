import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Z9Logo } from "./Z9Logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-yellow-400 bg-gradient-to-b from-yellow-50 to-yellow-100/70 text-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Z9Logo size="md" variant="on-white" />
            <p className="text-sm leading-relaxed text-amber-950">
              Z9 Automotive is an all-in-one cloud &amp; real-time garage
              management platform built for modern car, bike, EV, and
              multi-branch automotive workshops.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400 bg-white px-3.5 py-1.5 text-xs font-extrabold text-black shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-yellow-600" />
              Cloud-Synced &amp; Enterprise Secure
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-black">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-amber-950">
              <li>
                <Link href="/" className="transition hover:text-black hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="transition hover:text-black hover:underline">
                  Core Features
                </Link>
              </li>
              <li>
                <Link href="/#workshops" className="transition hover:text-black hover:underline">
                  Workshop Solutions
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="transition hover:text-black hover:underline">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/platform" className="transition hover:text-black hover:underline">
                  Z9 Web Platform
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-black">
              Core Modules
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-amber-950">
              <li>Digital Job Cards</li>
              <li>GST Billing &amp; Invoicing</li>
              <li>Spare Parts Inventory</li>
              <li>Counter Sales &amp; CRM</li>
              <li>WhatsApp Service Alerts</li>
              <li>Staff Attendance &amp; Payroll</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-black">
              Contact Z9 Automotive
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm font-medium text-amber-950">
              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-yellow-300 bg-white">
                  <Phone className="h-3.5 w-3.5 text-yellow-700" />
                </span>
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-yellow-300 bg-white">
                  <Mail className="h-3.5 w-3.5 text-yellow-700" />
                </span>
                support@z9automotive.com
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-yellow-300 bg-white">
                  <MapPin className="h-3.5 w-3.5 text-yellow-700" />
                </span>
                <span>Bengaluru &amp; Pan-India Workshop Support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-yellow-300 pt-6 text-xs font-semibold text-amber-950 sm:flex-row">
          <p>© {new Date().getFullYear()} Z9 Automotive. All rights reserved.</p>
          <p>Gold &amp; White Edition • Enterprise Workshop Security</p>
        </div>
      </div>
    </footer>
  );
}
