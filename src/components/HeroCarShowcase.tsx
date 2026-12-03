import React from "react";
import Link from "next/link";
import { ArrowRight, RotateCw, ShieldCheck } from "lucide-react";

/**
 * Studio-styled Z9 Automotive yellow-gold performance SUV showcase
 * paired with a compact live-bay console HUD card.
 */
export function HeroCarShowcase() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle studio gold glow behind vehicle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/35 blur-3xl sm:h-72 sm:w-[440px]"
      />

      {/* Detailed Yellow-Gold Performance SUV Vector Illustration */}
      <div className="relative z-10 w-full max-w-[560px]">
        <svg
          viewBox="0 0 680 320"
          className="h-auto w-full drop-shadow-[0_18px_24px_rgba(161,98,7,0.18)]"
          role="img"
          aria-label="Z9 Automotive Yellow-Gold Performance SUV"
        >
          <defs>
            <linearGradient id="z9BodyGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="48%" stopColor="#F5C518" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
            <linearGradient id="z9BodyHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FACC15" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#EAB308" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="z9Glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1F1A09" />
              <stop offset="60%" stopColor="#3F2E00" />
              <stop offset="100%" stopColor="#111111" />
            </linearGradient>
            <radialGradient id="z9FloorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CA8A04" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#EAB308" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Studio floor shadow */}
          <ellipse cx="345" cy="274" rx="285" ry="26" fill="url(#z9FloorShadow)" />

          {/* Underbody / Rear & Front Diffuser */}
          <path
            d="M84 234 L612 228 L602 248 L96 248 Z"
            fill="#111111"
          />

          {/* Main Sculpted SUV Body */}
          <path
            d="M68 214 C72 178, 96 154, 146 144 L232 94 C266 76, 326 70, 410 74 C478 78, 536 106, 588 142 C618 152, 634 176, 632 214 L598 228 L94 230 Z"
            fill="url(#z9BodyGold)"
            stroke="#A16207"
            strokeWidth="2"
          />

          {/* Hood & Roof Highlight */}
          <path
            d="M150 145 L234 98 C268 80, 326 74, 406 78 C462 81, 514 102, 558 134 C462 124, 304 128, 150 145 Z"
            fill="url(#z9BodyHighlight)"
          />

          {/* Aggressive Front Grille & Air Intakes */}
          <path
            d="M72 192 L148 186 L160 226 L82 226 Z"
            fill="#111111"
          />
          <path
            d="M84 198 L142 194 L148 202 L82 206 Z"
            fill="#F5C518"
            opacity="0.7"
          />
          <path
            d="M84 212 L146 208 L150 216 L84 219 Z"
            fill="#F5C518"
            opacity="0.5"
          />

          {/* Sharp LED Headlight */}
          <path
            d="M96 164 L168 156 L156 172 L90 174 Z"
            fill="#FFFFFF"
            stroke="#FDE047"
            strokeWidth="2"
          />
          <path d="M104 166 L154 161" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />

          {/* Windshield & Side Windows */}
          <path
            d="M236 102 C268 85, 324 80, 396 84 C446 87, 488 104, 520 130 L272 134 L218 134 Z"
            fill="url(#z9Glass)"
            stroke="#F5C518"
            strokeWidth="1.5"
          />
          {/* B-Pillar & C-Pillar */}
          <path d="M358 83 L348 133" stroke="#111111" strokeWidth="7" />
          <path d="M446 90 L432 132" stroke="#111111" strokeWidth="6" />

          {/* Sculpted Side Character Line & Door Crease */}
          <path
            d="M174 172 C274 162, 412 162, 558 176"
            fill="none"
            stroke="#854D0E"
            strokeWidth="2.5"
            opacity="0.65"
          />
          <path
            d="M250 202 L488 198"
            fill="none"
            stroke="#854D0E"
            strokeWidth="2"
            opacity="0.5"
          />

          {/* Side Mirror */}
          <path
            d="M274 128 L300 124 L304 138 L276 140 Z"
            fill="#111111"
            stroke="#F5C518"
            strokeWidth="1.5"
          />

          {/* Rear Taillight Accent */}
          <path
            d="M598 152 L626 158 L624 168 L592 162 Z"
            fill="#FACC15"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />

          {/* Front Wheel Arch + Alloy Rim */}
          <g transform="translate(188, 224)">
            <circle cx="0" cy="0" r="46" fill="#111111" />
            <circle cx="0" cy="0" r="33" fill="#27272A" stroke="#F5C518" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="10" fill="#F5C518" />
            <circle cx="0" cy="0" r="4" fill="#111111" />
            {/* Spokes */}
            <line x1="-28" y1="0" x2="28" y2="0" stroke="#FDE047" strokeWidth="3" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#FDE047" strokeWidth="3" />
            <line x1="-20" y1="-20" x2="20" y2="20" stroke="#FDE047" strokeWidth="2.5" />
            <line x1="-20" y1="20" x2="20" y2="-20" stroke="#FDE047" strokeWidth="2.5" />
          </g>

          {/* Rear Wheel Arch + Alloy Rim */}
          <g transform="translate(520, 222)">
            <circle cx="0" cy="0" r="44" fill="#111111" />
            <circle cx="0" cy="0" r="31" fill="#27272A" stroke="#F5C518" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="9.5" fill="#F5C518" />
            <circle cx="0" cy="0" r="3.5" fill="#111111" />
            {/* Spokes */}
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#FDE047" strokeWidth="3" />
            <line x1="0" y1="-26" x2="0" y2="26" stroke="#FDE047" strokeWidth="3" />
            <line x1="-18" y1="-18" x2="18" y2="18" stroke="#FDE047" strokeWidth="2.5" />
            <line x1="-18" y1="18" x2="18" y2="-18" stroke="#FDE047" strokeWidth="2.5" />
          </g>
        </svg>

        {/* 360° Studio Badge */}
        <div className="mt-1 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400 bg-white px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black shadow-2xs">
            <RotateCw className="h-3.5 w-3.5 text-yellow-600" />
            360° Digital Bay Inspection
          </span>
        </div>
      </div>

      {/* Compact Floating Live Workshop Console Card */}
      <div className="z9-hero-shadow relative z-20 mt-4 w-full rounded-2xl border-2 border-yellow-400 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-yellow-200 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-yellow-600" />
            <span className="text-xs font-black uppercase tracking-wider text-black">
              Z9 Live Workshop Console
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-extrabold text-black">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            Live Sync
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-yellow-300 bg-yellow-50/80 px-3 py-2">
            <p className="text-[10px] font-extrabold uppercase text-amber-950">
              Active Jobs
            </p>
            <p className="text-lg font-black text-black">18</p>
          </div>
          <div className="rounded-xl border border-yellow-300 bg-yellow-50/80 px-3 py-2">
            <p className="text-[10px] font-extrabold uppercase text-amber-950">
              Today Revenue
            </p>
            <p className="text-lg font-black text-black">₹64,850</p>
          </div>
          <div className="rounded-xl border border-yellow-300 bg-yellow-50/80 px-3 py-2">
            <p className="text-[10px] font-extrabold uppercase text-amber-950">
              Ready Delivery
            </p>
            <p className="text-lg font-black text-black">6</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-yellow-400 px-3.5 py-2.5">
          <span className="text-xs font-extrabold text-black">
            Z9-4821 • Creta • Brake Pad &amp; Service
          </span>
          <Link
            href="/platform"
            className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 text-xs font-extrabold text-black transition hover:bg-yellow-50"
          >
            Launch App <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
