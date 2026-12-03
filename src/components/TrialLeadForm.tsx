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

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-yellow-300 bg-white px-3.5 py-2.5 text-sm font-medium text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200";

  return (
    <div className="z9-card-shadow rounded-2xl border-2 border-yellow-400 bg-white p-6 sm:p-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-yellow-800">
        <Shield className="h-3.5 w-3.5 text-yellow-600" />
        7-Day Free Trial • No Credit Card Required
      </div>
      <h3 className="mt-3 text-2xl font-black tracking-tight text-black">
        Start Your Z9 Automotive Free Trial
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
        Get instant access to digital job cards, GST billing, inventory, and WhatsApp service alerts.
      </p>

      {status === "success" ? (
        <div className="mt-6 rounded-2xl border-2 border-yellow-400 bg-yellow-50 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-yellow-600" />
          <p className="mt-3 text-lg font-extrabold text-black">{message}</p>
          <p className="mt-1 text-sm text-amber-950">
            Our Z9 Automotive onboarding specialist will contact you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="e.g. Rajesh Kumar"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Garage / Workshop Name *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.garageName}
              onChange={(e) => setForm({ ...form, garageName: e.target.value })}
              placeholder="e.g. Z9 Motors & Service"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Email (Optional)
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="owner@workshop.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Workshop Type *
            </label>
            <select
              value={form.workshopType}
              onChange={(e) => setForm({ ...form, workshopType: e.target.value })}
              className={inputClass}
            >
              {workshopTypes.map((wt) => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              City *
            </label>
            <input
              type="text"
              required
              minLength={2}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="e.g. Bengaluru"
              className={inputClass}
            />
          </div>

          {status === "error" && (
            <div className="sm:col-span-2 rounded-xl border border-yellow-500 bg-yellow-100 px-4 py-2.5 text-sm font-semibold text-black">
              {message}
            </div>
          )}

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-base font-extrabold text-black shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-md disabled:opacity-60"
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
