import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCw, ShieldCheck } from "lucide-react";

/**
 * High-impact automotive hero showcase featuring a real yellow performance SUV
 * blended seamlessly into a black & charcoal-grey studio backdrop, paired with
 * a compact dark-glass Z9 Live Workshop Console bar.
 */
export function HeroCarShowcase() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle warm-gold + charcoal studio spotlight behind vehicle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/15 blur-3xl sm:h-80 sm:w-[480px]"
      />

      {/* Photorealistic Yellow Performance SUV with seamless dark-studio edge mask */}
      <div className="relative z-10 w-full max-w-[640px]">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl">
          <Image
            src="/images/z9-urus-hero.jpg"
            alt="Z9 Automotive Yellow Performance SUV"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center contrast-110 saturate-115"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 82% 76% at 52% 52%, #000 54%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 82% 76% at 52% 52%, #000 54%, transparent 100%)",
            }}
          />
          {/* Subtle dark vignette for seamless studio integration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/70 via-transparent to-[#09090B]/70"
          />
        </div>

        {/* 360° Studio Indicator & Accent Dots (matching flagship reference) */}
        <div className="mt-2 flex items-center justify-between px-2">
          <div className="w-16" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-zinc-200 backdrop-blur-xs">
            <RotateCw className="h-3.5 w-3.5 text-yellow-400" />
            360° Digital Bay
          </span>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400 ring-2 ring-yellow-400/40 ring-offset-2 ring-offset-[#0A0A0C]" />
            <span className="h-2 w-2 rounded-full bg-zinc-400" />
            <span className="h-2 w-2 rounded-full bg-zinc-600" />
          </div>
        </div>
      </div>

      {/* Compact Dark-Charcoal Live Workshop Console HUD */}
      <div className="relative z-20 mt-5 w-full rounded-2xl border border-yellow-400/35 bg-[#111114]/90 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-yellow-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-white">
              Z9 Live Workshop Console
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-extrabold text-black">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            Live Sync
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Active Jobs
            </p>
            <p className="text-lg font-black text-white">18</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Today Revenue
            </p>
            <p className="text-lg font-black text-yellow-400">₹64,850</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Ready Delivery
            </p>
            <p className="text-lg font-black text-white">6</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-yellow-400 px-3.5 py-2.5">
          <span className="text-xs font-extrabold text-black">
            Z9-4821 • Urus / Creta • Brake Pad &amp; Service
          </span>
          <Link
            href="/platform"
            className="inline-flex items-center gap-1 rounded-lg bg-black px-3 py-1 text-xs font-extrabold text-yellow-400 transition hover:bg-zinc-900"
          >
            Launch App <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
