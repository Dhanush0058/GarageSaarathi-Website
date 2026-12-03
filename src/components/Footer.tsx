import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Z9Logo } from "./Z9Logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-yellow-400 bg-yellow-50 text-black">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Z9Logo size="md" variant="on-white" />
            <p className="mt-4 text-sm leading-relaxed text-amber-950">
              Z9 Automotive is an all-in-one cloud &amp; real-time garage
              management platform built for modern car, bike, EV, and
              multi-branch automotive workshops.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-yellow-400 bg-white px-3 py-1 text-xs font-bold text-black">
              <ShieldCheck className="h-4 w-4 text-yellow-600" />
              Supabase RLS + Convex Real-Time
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-amber-950">
              <li>
                <Link href="/" className="hover:text-yellow-700">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-yellow-700">
                  Core Features
                </Link>
              </li>
              <li>
                <Link href="/#workshops" className="hover:text-yellow-700">
                  Workshop Solutions
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-yellow-700">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/platform" className="hover:text-yellow-700">
                  Z9 Web Platform
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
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
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-black">
              Contact Z9 Automotive
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-medium text-amber-950">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-yellow-600" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-yellow-600" />
                support@z9automotive.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
                Bengaluru &amp; Pan-India Workshop Support
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-yellow-300 pt-6 text-xs font-semibold text-amber-950 sm:flex-row">
          <p>© {new Date().getFullYear()} Z9 Automotive. All rights reserved.</p>
          <p>Built exclusively in Gold &amp; White with Enterprise Security.</p>
        </div>
      </div>
    </footer>
  );
}
