"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Check,
  ChevronDown,
  ClipboardList,
  Plus,
  Search,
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

const INITIAL_VEHICLES = [
  "Hyundai Creta SX",
  "Tata Nexon EV Max",
  "Maruti Suzuki Swift",
  "Honda City ZX",
  "Mahindra XUV700",
  "Kia Seltos HTX",
  "Toyota Fortuner",
  "Royal Enfield Classic 350",
  "MG ZS EV",
  "BMW X5",
  "Lamborghini Urus Performante",
];

const INITIAL_MECHANICS = ["Vikram S.", "Imran K.", "Suresh P.", "Manoj R."];

const INITIAL_CATEGORIES = [
  "Periodic Service",
  "Mechanical & Engine",
  "Brakes & Suspension",
  "AC & Electrical",
  "EV Diagnostics",
  "Detailing & Body",
];

const INITIAL_SUBCATEGORIES = [
  "40,000 km Major Service",
  "Synthetic Oil & Filter Change",
  "Brake Pad & Rotor Service",
  "AC Gas Top-Up & Coil Clean",
  "HV Battery Health Scan",
  "Ceramic Coating & Polish",
];

const QUICK_COMPLAINTS = [
  {
    complaint: "Engine oil & filter overdue",
    solution: "Full synthetic oil & OEM filter change",
  },
  {
    complaint: "Brake squeal / low pad thickness",
    solution: "Front & rear brake pad inspection & replacement",
  },
  {
    complaint: "AC cooling insufficient",
    solution: "AC gas top-up & cabin filter cleaning",
  },
  {
    complaint: "Wheel vibration at 80+ km/h",
    solution: "4-wheel balancing & laser alignment",
  },
];

function cleanInput(v: string): string {
  return v.replace(/[<>]/g, "").trimStart();
}

interface CreatableDropdownProps {
  label: string;
  required?: boolean;
  value: string;
  options: string[];
  placeholder: string;
  addLabel: string;
  onSelect: (val: string) => void;
  onAddOption: (newVal: string) => void;
}

function CreatableDropdown({
  label,
  required,
  value,
  options,
  placeholder,
  addLabel,
  onSelect,
  onAddOption,
}: CreatableDropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const trimmed = cleanInput(query).trim();
  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(trimmed.toLowerCase())
  );
  const exactExists = options.some(
    (opt) => opt.toLowerCase() === trimmed.toLowerCase()
  );

  function handleAdd() {
    if (!trimmed) return;
    onAddOption(trimmed);
    onSelect(trimmed);
    setQuery("");
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs font-semibold text-black">
        {label} {required && "*"}
      </label>

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="mt-1.5 flex w-full items-center justify-between rounded-xl border border-yellow-300 bg-white px-3.5 py-2.5 text-left text-sm font-medium text-black outline-none transition hover:border-yellow-500 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300/60"
      >
        <span className={value ? "text-black" : "text-amber-950/60"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-yellow-600 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="z9-card-shadow absolute left-0 right-0 z-40 mt-1.5 overflow-hidden rounded-xl border-2 border-yellow-400 bg-white">
          <div className="flex items-center gap-2 border-b border-yellow-200 bg-yellow-50/70 px-3 py-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-yellow-600" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(cleanInput(e.target.value))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (filtered.length === 1 && exactExists) {
                    onSelect(filtered[0]);
                    setQuery("");
                    setOpen(false);
                  } else if (trimmed) {
                    handleAdd();
                  }
                }
              }}
              placeholder="Search or type new..."
              className="w-full bg-transparent text-sm font-medium text-black outline-none"
            />
          </div>

          <div className="max-h-48 overflow-y-auto py-1">
            {filtered.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onSelect(opt);
                  setQuery("");
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-sm transition hover:bg-yellow-50 ${
                  opt === value
                    ? "bg-yellow-100 font-semibold text-black"
                    : "font-medium text-black"
                }`}
              >
                <span>{opt}</span>
                {opt === value && <Check className="h-3.5 w-3.5 text-yellow-700" />}
              </button>
            ))}

            {filtered.length === 0 && !trimmed && (
              <p className="px-3.5 py-2 text-xs text-amber-950">
                No suggestions found.
              </p>
            )}
          </div>

          <div className="border-t border-yellow-200 bg-yellow-50 p-1.5">
            {trimmed && !exactExists ? (
              <button
                type="button"
                onClick={handleAdd}
                className="flex w-full items-center gap-1.5 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-semibold text-black transition hover:bg-yellow-500"
              >
                <Plus className="h-3.5 w-3.5" />
                {addLabel}: &ldquo;{trimmed}&rdquo;
              </button>
            ) : (
              <p className="px-2 py-1 text-xs font-medium text-amber-950">
                Type above to {addLabel.toLowerCase()}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function JobCardBuilder({ onBack, onCreate }: JobCardBuilderProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleReg, setVehicleReg] = useState("");

  const [vehicleOptions, setVehicleOptions] = useState(INITIAL_VEHICLES);
  const [vehicleModel, setVehicleModel] = useState("");

  const [mechanicOptions, setMechanicOptions] = useState(INITIAL_MECHANICS);
  const [mechanicName, setMechanicName] = useState("Vikram S.");

  const [categoryOptions, setCategoryOptions] = useState(INITIAL_CATEGORIES);
  const [category, setCategory] = useState("Periodic Service");

  const [subcategoryOptions, setSubcategoryOptions] = useState(
    INITIAL_SUBCATEGORIES
  );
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
            <h2 className="text-xl font-bold tracking-tight text-black">
              Job Card Workspace
            </h2>
            <p className="text-sm text-amber-950">
              Create customers, register vehicles, log complaints, and build GST job cards.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-yellow-400 bg-yellow-100 px-3.5 py-1 text-xs font-semibold text-black shadow-[0_0_16px_rgba(245,197,24,0.35)]">
          Series: General (Z9-0011)
        </span>
      </div>

      {/* Main Builder Card */}
      <form
        onSubmit={handleSubmit}
        className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 sm:p-7"
      >
        <div className="border-b border-yellow-200 pb-4">
          <h3 className="text-base font-bold text-black">Build Job Card</h3>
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
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all ${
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
                    className={`text-xs font-semibold ${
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
            <div className="flex items-center gap-2 text-sm font-bold text-black">
              <User className="h-4 w-4 text-yellow-600" />
              Customer &amp; Vehicle Details
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-black">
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
                <label className="block text-xs font-semibold text-black">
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
                <label className="block text-xs font-semibold text-black">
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

              <CreatableDropdown
                label="Vehicle Make & Model"
                required
                value={vehicleModel}
                options={vehicleOptions}
                placeholder="Select or add vehicle..."
                addLabel="+ Add new vehicle"
                onSelect={setVehicleModel}
                onAddOption={(val) =>
                  setVehicleOptions((prev) =>
                    prev.includes(val) ? prev : [val, ...prev]
                  )
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <CreatableDropdown
                label="Assign Mechanic"
                value={mechanicName}
                options={mechanicOptions}
                placeholder="Select or add mechanic..."
                addLabel="+ Add new mechanic"
                onSelect={setMechanicName}
                onAddOption={(val) =>
                  setMechanicOptions((prev) =>
                    prev.includes(val) ? prev : [...prev, val]
                  )
                }
              />

              <CreatableDropdown
                label="Job Card Category"
                value={category}
                options={categoryOptions}
                placeholder="Select or add category..."
                addLabel="+ Add new category"
                onSelect={setCategory}
                onAddOption={(val) =>
                  setCategoryOptions((prev) =>
                    prev.includes(val) ? prev : [...prev, val]
                  )
                }
              />

              <CreatableDropdown
                label="Job Subcategory (Optional)"
                value={subcategory}
                options={subcategoryOptions}
                placeholder="Select or add subcategory..."
                addLabel="+ Add new subcategory"
                onSelect={setSubcategory}
                onAddOption={(val) =>
                  setSubcategoryOptions((prev) =>
                    prev.includes(val) ? prev : [...prev, val]
                  )
                }
              />
            </div>

            {/* Customer Complaints & Solutions */}
            <div className="rounded-2xl border border-yellow-300 bg-yellow-50/40 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-black">
                    Customer Complaints &amp; Solutions
                  </h4>
                  <p className="text-sm text-amber-950">
                    1. Complaint → 2. Solution / Action
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addBlankComplaint}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-400 bg-white px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-yellow-100"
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
                    className="rounded-full border border-yellow-300 bg-white px-3 py-1 text-xs font-semibold text-black transition hover:border-yellow-500 hover:bg-yellow-100"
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
                        className="rounded-lg border border-yellow-200 px-3 py-1.5 text-sm font-semibold text-black outline-none focus:border-yellow-500 sm:col-span-5"
                      />
                      <input
                        value={c.solution}
                        onChange={(e) => {
                          const next = [...complaints];
                          next[idx].solution = cleanInput(e.target.value);
                          setComplaints(next);
                        }}
                        placeholder="Recommended solution"
                        className="rounded-lg border border-yellow-200 px-3 py-1.5 text-sm font-semibold text-black outline-none focus:border-yellow-500 sm:col-span-5"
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
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_20px_rgba(245,197,24,0.45)] transition hover:bg-yellow-500"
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
            <div className="flex items-center gap-2 text-sm font-bold text-black">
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
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-semibold text-black transition hover:bg-yellow-500 sm:col-span-2"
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
                    <span className="text-sm font-bold text-black">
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
              <div className="mt-2 flex justify-between border-t border-yellow-300 pt-2 text-base font-bold text-black">
                <span>Estimated Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-yellow-400 bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-yellow-50"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_20px_rgba(245,197,24,0.45)] transition hover:bg-yellow-500"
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
            <div className="flex items-center gap-2 text-sm font-bold text-black">
              <Car className="h-4 w-4 text-yellow-600" />
              Final Inspection &amp; Handover Details
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-black">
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
                <label className="block text-xs font-semibold text-black">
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
                  <p className="text-xs font-semibold uppercase text-amber-950">
                    Ready to Open Digital Job Card ({category})
                  </p>
                  <p className="mt-0.5 text-base font-bold text-black">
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
                className="rounded-xl border border-yellow-400 bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-yellow-50"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(245,197,24,0.55)] transition hover:bg-yellow-500"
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
