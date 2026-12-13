"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  ClipboardList,
  Plus,
  Trash2,
  User,
  Wrench,
} from "lucide-react";

export interface BuiltJobCard {
  vehicleReg: string;
  vehicleModel: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  mechanicName: string;
  estimatedAmount: number;
  category: string;
  complaints: { complaint: string; solution: string }[];
}

interface JobCardBuilderProps {
  onBack: () => void;
  onCreate: (job: BuiltJobCard) => void;
}

const QUICK_COMPLAINTS = [
  { complaint: "Engine oil & filter overdue", solution: "Full synthetic oil & OEM filter change" },
  { complaint: "Brake squeal / low pad thickness", solution: "Front & rear brake pad inspection & replacement" },
  { complaint: "AC cooling insufficient", solution: "AC gas top-up & cabin filter cleaning" },
  { complaint: "Wheel vibration at 80+ km/h", solution: "4-wheel balancing & laser alignment" },
];

const CATEGORIES = [
  "Periodic Service",
  "Mechanical & Engine",
  "Brakes & Suspension",
  "AC & Electrical",
  "EV Diagnostics",
  "Detailing & Body",
];

function cleanInput(v: string): string {
  return v.replace(/[<>]/g, "").trimStart();
}

export function JobCardBuilder({ onBack, onCreate }: JobCardBuilderProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleReg, setVehicleReg] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [mechanicName, setMechanicName] = useState("Vikram S.");
  const [category, setCategory] = useState("Periodic Service");
  const [subcategory, setSubcategory] = useState("");
  const [complaints, setComplaints] = useState<
    { complaint: string; solution: string }[]
  >([]);

  const [services, setServices] = useState<
    { name: string; qty: number; price: number }[]
  >([
    { name: "5W-30 Synthetic Engine Oil (4L)", qty: 1, price: 2450 },
    { name: "Periodic Inspection & Labor", qty: 1, price: 1200 },
  ]);
  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState("950");
  const [odometer, setOdometer] = useState("42500");
  const [notes, setNotes] = useState("");

  const subtotal = services.reduce((sum, s) => sum + s.qty * s.price, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  function addQuickComplaint(item: { complaint: string; solution: string }) {
    if (complaints.some((c) => c.complaint === item.complaint)) return;
    setComplaints((prev) => [...prev, item]);
  }

  function addBlankComplaint() {
    setComplaints((prev) => [...prev, { complaint: "", solution: "" }]);
  }

  function addServiceRow() {
    if (!newServiceName.trim()) return;
    setServices((prev) => [
      ...prev,
      {
        name: cleanInput(newServiceName).trim(),
        qty: 1,
        price: Math.max(0, Number(newServicePrice) || 0),
      },
    ]);
    setNewServiceName("");
    setNewServicePrice("950");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onCreate({
      vehicleReg: vehicleReg.toUpperCase() || "KA-01-Z9-0001",
      vehicleModel: vehicleModel || "Luxury SUV",
      customerName: customerName || "Walk-in Customer",
      customerPhone: customerPhone || "+91 98765 43210",
      serviceType:
        services.map((s) => s.name).slice(0, 2).join(" + ") || category,
      mechanicName,
      estimatedAmount: total,
      category,
      complaints,
    });
  }

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-yellow-300 bg-white px-3.5 py-2.5 text-sm font-medium text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300/60";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-yellow-300 bg-white text-black transition hover:bg-yellow-50"
            aria-label="Back to job cards"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-black tracking-tight text-black">
              Job Card Workspace
            </h2>
            <p className="text-xs font-medium text-amber-950">
              Create customers, register vehicles, log complaints, and build GST job cards.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3.5 py-1 text-xs font-extrabold text-black shadow-[0_0_16px_rgba(245,197,24,0.35)]">
          Series: General (Z9-0011)
        </span>
      </div>

      {/* Main Builder Card */}
      <form
        onSubmit={handleSubmit}
        className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 sm:p-7"
      >
        <div className="border-b border-yellow-200 pb-4">
          <h3 className="text-base font-black text-black">Build Job Card</h3>
          <p className="mt-0.5 text-xs text-amber-950">
            Complete the 3-step workflow below to assign a mechanic and generate a live bay order.
          </p>
        </div>

        {/* 3-Step Progress Stepper */}
        <div className="mt-5 rounded-2xl border border-yellow-200 bg-yellow-50/60 px-4 py-4">
          <div className="mx-auto grid max-w-2xl grid-cols-3 items-center gap-2 text-center">
            {[
              { num: 1 as const, label: "Customer & Vehicle" },
              { num: 2 as const, label: "Services & Parts" },
              { num: 3 as const, label: "Final Details" },
            ].map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-black transition-all ${
                      active
                        ? "bg-yellow-400 text-black shadow-[0_0_20px_rgba(245,197,24,0.65)] ring-2 ring-yellow-500"
                        : done
                          ? "bg-black text-yellow-400"
                          : "border border-yellow-300 bg-white text-amber-950"
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : s.num}
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      active ? "text-black" : "text-amber-950"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 1: CUSTOMER & VEHICLE */}
        {step === 1 && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center gap-2 text-sm font-black text-black">
              <User className="h-4 w-4 text-yellow-600" />
              Customer &amp; Vehicle Details
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Customer Name *
                </label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(cleanInput(e.target.value))}
                  placeholder="e.g. Arjun Mehta"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(cleanInput(e.target.value))}
                  placeholder="+91 98450 11223"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Vehicle Registration *
                </label>
                <input
                  required
                  value={vehicleReg}
                  onChange={(e) =>
                    setVehicleReg(cleanInput(e.target.value).toUpperCase())
                  }
                  placeholder="KA-01-MN-4421"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Vehicle Make &amp; Model *
                </label>
                <input
                  required
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(cleanInput(e.target.value))}
                  placeholder="e.g. Hyundai Creta SX"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Assign Mechanic
                </label>
                <select
                  value={mechanicName}
                  onChange={(e) => setMechanicName(e.target.value)}
                  className={fieldClass}
                >
                  <option>Vikram S.</option>
                  <option>Imran K.</option>
                  <option>Suresh P.</option>
                  <option>Manoj R.</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Job Card Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={fieldClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Job Subcategory (Optional)
                </label>
                <input
                  value={subcategory}
                  onChange={(e) => setSubcategory(cleanInput(e.target.value))}
                  placeholder="e.g. 40,000 km Major Service"
                  className={fieldClass}
                />
              </div>
            </div>

            {/* Customer Complaints & Solutions */}
            <div className="rounded-2xl border border-yellow-300 bg-yellow-50/40 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-black text-black">
                    Customer Complaints &amp; Solutions
                  </h4>
                  <p className="text-xs text-amber-950">
                    1. Complaint → 2. Solution / Action
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addBlankComplaint}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-400 bg-white px-3 py-1.5 text-xs font-extrabold text-black transition hover:bg-yellow-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Row
                </button>
              </div>

              {/* Quick select chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_COMPLAINTS.map((item) => (
                  <button
                    key={item.complaint}
                    type="button"
                    onClick={() => addQuickComplaint(item)}
                    className="rounded-full border border-yellow-300 bg-white px-3 py-1 text-[11px] font-bold text-black transition hover:border-yellow-500 hover:bg-yellow-100"
                  >
                    + {item.complaint}
                  </button>
                ))}
              </div>

              {complaints.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-yellow-300 bg-white p-4 text-center text-xs font-semibold text-amber-950">
                  No customer complaints added yet. Click a quick chip above or &ldquo;Add Row&rdquo;.
                </p>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {complaints.map((c, idx) => (
                    <div
                      key={idx}
                      className="grid items-center gap-2 rounded-xl border border-yellow-200 bg-white p-2.5 sm:grid-cols-11"
                    >
                      <input
                        value={c.complaint}
                        onChange={(e) => {
                          const next = [...complaints];
                          next[idx].complaint = cleanInput(e.target.value);
                          setComplaints(next);
                        }}
                        placeholder="Customer complaint"
                        className="rounded-lg border border-yellow-200 px-3 py-1.5 text-xs font-semibold text-black outline-none focus:border-yellow-500 sm:col-span-5"
                      />
                      <input
                        value={c.solution}
                        onChange={(e) => {
                          const next = [...complaints];
                          next[idx].solution = cleanInput(e.target.value);
                          setComplaints(next);
                        }}
                        placeholder="Recommended solution"
                        className="rounded-lg border border-yellow-200 px-3 py-1.5 text-xs font-semibold text-black outline-none focus:border-yellow-500 sm:col-span-5"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setComplaints(complaints.filter((_, i) => i !== idx))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-yellow-200 text-amber-950 hover:bg-yellow-100"
                        aria-label="Remove row"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-extrabold text-black shadow-[0_0_20px_rgba(245,197,24,0.45)] transition hover:bg-yellow-500"
              >
                Next: Services &amp; Parts
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SERVICES & PARTS */}
        {step === 2 && (
          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-2 text-sm font-black text-black">
              <Wrench className="h-4 w-4 text-yellow-600" />
              Services, Labor &amp; Spare Parts (18% GST)
            </div>

            <div className="grid gap-3 rounded-2xl border border-yellow-300 bg-yellow-50/50 p-4 sm:grid-cols-12">
              <input
                value={newServiceName}
                onChange={(e) => setNewServiceName(cleanInput(e.target.value))}
                placeholder="Add spare part or labor item..."
                className="rounded-xl border border-yellow-300 bg-white px-3.5 py-2 text-sm font-medium text-black outline-none focus:border-yellow-500 sm:col-span-7"
              />
              <input
                type="number"
                min={0}
                value={newServicePrice}
                onChange={(e) => setNewServicePrice(e.target.value)}
                placeholder="Price (₹)"
                className="rounded-xl border border-yellow-300 bg-white px-3.5 py-2 text-sm font-medium text-black outline-none focus:border-yellow-500 sm:col-span-3"
              />
              <button
                type="button"
                onClick={addServiceRow}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-extrabold text-black transition hover:bg-yellow-500 sm:col-span-2"
              >
                <Plus className="h-4 w-4" />
                Add
              </button>
            </div>

            <div className="space-y-2">
              {services.map((s, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-yellow-200 bg-white px-4 py-3"
                >
                  <span className="text-sm font-bold text-black">{s.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-black">
                      ₹{(s.qty * s.price).toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setServices(services.filter((_, i) => i !== idx))
                      }
                      className="rounded-lg border border-yellow-200 p-1.5 text-amber-950 hover:bg-yellow-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-yellow-300 bg-yellow-50 p-4 text-sm">
              <div className="flex justify-between font-semibold text-amber-950">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="mt-1 flex justify-between font-semibold text-amber-950">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString("en-IN")}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-yellow-300 pt-2 text-base font-black text-black">
                <span>Estimated Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-yellow-400 bg-white px-5 py-2.5 text-sm font-extrabold text-black hover:bg-yellow-50"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-extrabold text-black shadow-[0_0_20px_rgba(245,197,24,0.45)] transition hover:bg-yellow-500"
              >
                Next: Final Details
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: FINAL DETAILS */}
        {step === 3 && (
          <div className="mt-6 space-y-5">
            <div className="flex items-center gap-2 text-sm font-black text-black">
              <Car className="h-4 w-4 text-yellow-600" />
              Final Inspection &amp; Handover Details
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Odometer Reading (km)
                </label>
                <input
                  type="number"
                  value={odometer}
                  onChange={(e) => setOdometer(e.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-black">
                  Technician Notes
                </label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(cleanInput(e.target.value))}
                  placeholder="Any pre-existing scratches or special instructions"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="rounded-2xl border-2 border-yellow-400 bg-yellow-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold uppercase text-amber-950">
                    Ready to Open Digital Job Card
                  </p>
                  <p className="mt-0.5 text-base font-black text-black">
                    {vehicleReg || "KA-01-Z9-0001"} • {vehicleModel || "Vehicle"} — ₹
                    {total.toLocaleString("en-IN")}
                  </p>
                </div>
                <ClipboardList className="h-7 w-7 text-yellow-600" />
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-xl border border-yellow-400 bg-white px-5 py-2.5 text-sm font-extrabold text-black hover:bg-yellow-50"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 text-sm font-extrabold text-black shadow-[0_0_24px_rgba(245,197,24,0.55)] transition hover:bg-yellow-500"
              >
                <Check className="h-4 w-4" />
                Create Digital Job Card
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
