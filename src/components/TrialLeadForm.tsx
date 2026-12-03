"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Shield } from "lucide-react";

const workshopTypes = [
  "Car Garage",
  "Bike Workshop",
  "EV Garage",
  "Multi-Branch",
  "Detailing & Tyre",
  "Fleet Workshop",
] as const;

export function TrialLeadForm() {
  const [form, setForm] = useState({
    fullName: "",
    garageName: "",
    phone: "",
    email: "",
    workshopType: "Car Garage",
    city: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(json.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setMessage(json.message);
      setForm({
        fullName: "",
        garageName: "",
        phone: "",
        email: "",
        workshopType: "Car Garage",
        city: "",
      });
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="rounded-2xl border-2 border-yellow-400 bg-white p-6 shadow-lg sm:p-8">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-yellow-700">
        <Shield className="h-4 w-4 text-yellow-600" />
        7-Day Free Trial • No Credit Card Required
      </div>
      <h3 className="mt-2 text-2xl font-extrabold text-black">
        Start Your Z9 Automotive Free Trial
      </h3>
      <p className="mt-1 text-sm text-amber-950">
        Get instant access to digital job cards, GST billing, inventory, and WhatsApp service alerts.
      </p>

      {status === "success" ? (
        <div className="mt-6 rounded-xl border-2 border-yellow-400 bg-yellow-50 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-yellow-600" />
          <p className="mt-3 text-lg font-bold text-black">{message}</p>
          <p className="mt-1 text-sm text-amber-950">
            Our Z9 Automotive onboarding specialist will contact you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="e.g. Rajesh Kumar"
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              Garage / Workshop Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.garageName}
              onChange={(e) => setForm({ ...form, garageName: e.target.value })}
              placeholder="e.g. Z9 Motors & Service"
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              Email (Optional)
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="owner@workshop.com"
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              Workshop Type *
            </label>
            <select
              value={form.workshopType}
              onChange={(e) => setForm({ ...form, workshopType: e.target.value })}
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            >
              {workshopTypes.map((wt) => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-black">
              City *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g. Bengaluru"
              className="mt-1 w-full rounded-lg border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm text-black outline-none focus:border-yellow-500"
            />
          </div>

          {status === "error" && (
            <div className="sm:col-span-2 rounded-lg border border-yellow-500 bg-yellow-100 px-4 py-2.5 text-sm font-semibold text-black">
              {message}
            </div>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-base font-extrabold text-black shadow-sm transition hover:bg-yellow-500 disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting..." : "Activate 7-Day Free Trial"}
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
