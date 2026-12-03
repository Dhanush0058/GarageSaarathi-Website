"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { Z9Logo } from "./Z9Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Workshops", href: "/#workshops" },
  { label: "Comparison", href: "/#comparison" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Platform", href: "/platform" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yellow-300/80 bg-white/95 shadow-2xs backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <Z9Logo size="sm" variant="on-white" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold tracking-tight text-black transition-all duration-150 hover:bg-yellow-50 hover:text-yellow-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-400 bg-white px-4 py-2.5 text-sm font-bold text-black transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-50 hover:shadow-xs"
          >
            <ShieldCheck className="h-4 w-4 text-yellow-600" />
            Login
          </Link>
          <Link
            href="/#free-trial"
            className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-extrabold text-black shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-sm"
          >
            Start 7-Day Free Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-xl border border-yellow-300 bg-white p-2.5 text-black transition hover:bg-yellow-50 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-yellow-200 bg-white px-4 py-4 shadow-md lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-black transition hover:bg-yellow-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-yellow-200 pt-3.5">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-yellow-400 bg-white px-4 py-2.5 text-center text-sm font-bold text-black transition hover:bg-yellow-50"
              >
                Login to Platform
              </Link>
              <Link
                href="/#free-trial"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-yellow-400 px-4 py-2.5 text-center text-sm font-extrabold text-black transition hover:bg-yellow-500"
              >
                Start 7-Day Free Trial
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
