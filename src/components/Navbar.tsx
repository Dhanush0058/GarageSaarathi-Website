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
    <header className="sticky top-0 z-50 border-b border-yellow-300 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Z9Logo size="sm" variant="on-white" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-black transition-colors hover:text-yellow-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-yellow-400 bg-white px-4 py-2 text-sm font-bold text-black transition hover:bg-yellow-50"
          >
            <ShieldCheck className="h-4 w-4 text-yellow-600" />
            Login
          </Link>
          <Link
            href="/#free-trial"
            className="inline-flex items-center gap-1.5 rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-black shadow-sm transition hover:bg-yellow-500"
          >
            Start 7-Day Free Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg border border-yellow-300 bg-white p-2 text-black lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-yellow-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-black hover:bg-yellow-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-yellow-200 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border-2 border-yellow-400 bg-white px-4 py-2 text-center text-sm font-bold text-black"
              >
                Login to Platform
              </Link>
              <Link
                href="/#free-trial"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-yellow-400 px-4 py-2 text-center text-sm font-bold text-black"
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
