"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  ShieldCheck,
} from "lucide-react";
import { Car3DViewer, type CarModelKey } from "./Car3DViewer";

interface VehicleSlide {
  id: CarModelKey;
  name: string;
  bayJob: string;
  service: string;
  dotClass: string;
  accentGlow: string;
}

const vehicles: VehicleSlide[] = [
  {
    id: "urus",
    name: "3D Performance SUV • Z9 Bay 01",
    bayJob: "Z9-4821",
    service: "Periodic Service & Ceramic Brakes",
    dotClass: "bg-yellow-400",
    accentGlow: "bg-yellow-400/20",
  },
  {
    id: "huracan",
    name: "3D Track Supercar • Z9 Bay 02",
    bayJob: "Z9-4822",
    service: "Aero Calibration & Performance Tune",
    dotClass: "bg-lime-400",
    accentGlow: "bg-yellow-300/20",
  },
  {
    id: "taycan",
    name: "3D EV Gran Turismo • Z9 Bay 03",
    bayJob: "Z9-4823",
    service: "High-Voltage Battery & Alignment",
    dotClass: "bg-white",
    accentGlow: "bg-white/15",
  },
];

export function HeroCarShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [displayAngle, setDisplayAngle] = useState(45);
  const [targetAngle, setTargetAngle] = useState<number | null>(null);

  const activeCar = vehicles[activeIndex];

  function selectCar(index: number) {
    setActiveIndex(index);
  }

  function prevCar() {
    selectCar((activeIndex - 1 + vehicles.length) % vehicles.length);
  }

  function nextCar() {
    selectCar((activeIndex + 1) % vehicles.length);
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Studio ambient spotlight behind 3D car */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[34%] h-64 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-500 sm:h-72 sm:w-[480px] ${activeCar.accentGlow}`}
      />

      {/* True WebGL 3D 360° Vehicle Stage */}
      <div className="relative z-10 w-full max-w-[660px] select-none">
        <Car3DViewer
          model={activeCar.id}
          autoSpin={autoSpin}
          onUserInteract={() => setAutoSpin(false)}
          onAngleChange={setDisplayAngle}
          targetAngle={targetAngle}
        />

        {/* 360° Control Bar + Vehicle Switcher Dots */}
        <div className="mt-1 flex w-full flex-wrap items-center justify-between gap-3 px-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevCar}
              aria-label="Previous 3D vehicle"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:border-yellow-400/60 hover:text-yellow-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextCar}
              aria-label="Next 3D vehicle"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:border-yellow-400/60 hover:text-yellow-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="ml-1 hidden text-[11px] font-bold tracking-wide text-zinc-300 sm:inline">
              {activeCar.name}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest transition ${
              autoSpin
                ? "border-yellow-400 bg-yellow-400 text-black shadow-sm"
                : "border-white/20 bg-white/5 text-zinc-100 hover:border-yellow-400/70 hover:text-yellow-300"
            }`}
          >
            <RotateCw
              className={`h-3.5 w-3.5 ${
                autoSpin ? "animate-spin text-black" : "text-yellow-400"
              }`}
            />
            {autoSpin
              ? `3D 360° Spin • ${displayAngle}°`
              : `3D Orbit • ${displayAngle}°`}
          </button>

          {/* Vehicle Selector Dots */}
          <div className="flex items-center gap-2.5">
            {vehicles.map((v, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => selectCar(idx)}
                  aria-label={`Select ${v.name}`}
                  className={`h-3 w-3 rounded-full transition-all ${v.dotClass} ${
                    isSelected
                      ? "scale-110 ring-2 ring-yellow-400 ring-offset-2 ring-offset-[#0C0C0E]"
                      : "opacity-60 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Manual 360° 3D Camera Orbit Scrubber */}
        <div className="mx-auto mt-2.5 flex w-full max-w-xs items-center gap-2.5 px-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            0°
          </span>
          <input
            type="range"
            min={0}
            max={360}
            value={displayAngle}
            onChange={(e) => {
              setAutoSpin(false);
              setTargetAngle(Number(e.target.value));
            }}
            aria-label="Orbit 3D vehicle 360 degrees"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-yellow-400"
          />
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            360°
          </span>
        </div>
      </div>

      {/* Compact Dark-Charcoal Live Workshop Console HUD */}
      <div className="relative z-20 mt-4 w-full rounded-2xl border border-yellow-400/35 bg-[#111114]/90 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-5">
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
            {activeCar.bayJob} • {activeCar.service}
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
