"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How quickly can I set up Z9 Automotive for my garage?",
    a: "You can start in under 5 minutes. Add your workshop GST details, import your spare parts list, and create your first digital job card immediately on web or mobile.",
  },
  {
    q: "Does Z9 Automotive support GST billing and CA-ready reports?",
    a: "Yes. Every estimate, counter sale, and final invoice supports HSN/SAC codes, CGST/SGST/IGST splits, and one-click Excel/CSV exports for your Chartered Accountant.",
  },
  {
    q: "Can I manage multiple garage branches from one login?",
    a: "Yes. Our Multi-Branch Control lets owners monitor live job cards, inter-branch stock transfers, and branch-wise revenue from a single centralized dashboard.",
  },
  {
    q: "How do WhatsApp service alerts work?",
    a: "Z9 Automotive automatically sends job card status links, digital estimates, invoice PDFs, upcoming service reminders, and birthday wishes directly to your customers.",
  },
  {
    q: "Is my workshop data secure?",
    a: "Yes. Z9 Automotive uses Supabase Row-Level Security (RLS) so each workshop only accesses its own records, paired with Convex real-time sync and strict HTTP security headers.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border bg-white transition-all duration-150 ${
              isOpen
                ? "border-yellow-400 shadow-sm"
                : "border-yellow-300/90 hover:border-yellow-400"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-base font-extrabold tracking-tight text-black">
                {item.q}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen ? "bg-yellow-400 text-black" : "bg-yellow-50 text-yellow-700"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-yellow-200/80 px-5 py-4 text-sm leading-relaxed text-amber-950">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
