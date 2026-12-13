"use client";

import React, { useState } from "react";
import {
  Car,
  Download,
  Edit3,
  FileText,
  LayoutGrid,
  List,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

type VehicleCategory =
  | "4-Wheeler"
  | "2-Wheeler"
  | "3-Wheeler"
  | "Truck"
  | "Tractor";

interface VehicleRecord {
  id: string;
  category: VehicleCategory;
  reg: string;
  vin: string;
  make: string;
  model: string;
  variant: string;
  year: string;
  fuel: string;
  color: string;
  customerName: string;
  customerPhone: string;
  odExpiry?: string;
  pucExpiry?: string;
  batteryBrand?: string;
  amcNo?: string;
}

const INITIAL_VEHICLES: VehicleRecord[] = [
  {
    id: "v1",
    category: "2-Wheeler",
    reg: "TG 06 BB 0220",
    vin: "ME3U3S5C1P00220",
    make: "Royal Enfield",
    model: "Royal Enfield Bullet 350",
    variant: "Standard",
    year: "12/12/2026",
    fuel: "Petrol",
    color: "Black",
    customerName: "Goute Pradeep Kumar",
    customerPhone: "8978930639",
    amcNo: "2121",
  },
  {
    id: "v2",
    category: "2-Wheeler",
    reg: "TG 09 BD 5623",
    vin: "ME3J3C5F2P05623",
    make: "Royal Enfield",
    model: "Royal Enfield Hunter 350",
    variant: "Standard",
    year: "01/11/2026",
    fuel: "Petrol",
    color: "Gold",
    customerName: "Raju Konagandla",
    customerPhone: "8074413247",
  },
  {
    id: "v3",
    category: "4-Wheeler",
    reg: "KA 01 MN 4421",
    vin: "MALC381RLKM4421",
    make: "Hyundai",
    model: "Hyundai Creta SX",
    variant: "SX (O) Turbo",
    year: "15/06/2025",
    fuel: "Diesel",
    color: "White",
    customerName: "Arjun Mehta",
    customerPhone: "9845011223",
  },
  {
    id: "v4",
    category: "4-Wheeler",
    reg: "MH 12 EV 9012",
    vin: "MAT627125P9012",
    make: "Tata",
    model: "Tata Nexon EV Max",
    variant: "XZ+ Lux",
    year: "20/03/2026",
    fuel: "Electric",
    color: "White",
    customerName: "Priya Nair",
    customerPhone: "9822033445",
  },
];

const CATEGORIES: { id: VehicleCategory; sub: string }[] = [
  { id: "4-Wheeler", sub: "Car / SUV / Commercial" },
  { id: "2-Wheeler", sub: "Bike / Cycle" },
  { id: "3-Wheeler", sub: "Auto / Rickshaw" },
  { id: "Truck", sub: "Commercial" },
  { id: "Tractor", sub: "Agriculture" },
];

const BRANDS = [
  "Hyundai",
  "Tata",
  "Maruti Suzuki",
  "Honda",
  "Royal Enfield",
  "Kia",
  "Mahindra",
  "Toyota",
  "Lamborghini",
];

const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "CNG", "Hybrid"];
const COLORS = ["White", "Yellow-Gold", "Black", "Silver", "Blue"];

function clean(v: string): string {
  return v.replace(/[<>]/g, "").trimStart();
}

export function VehiclesModule() {
  const [vehicles, setVehicles] = useState<VehicleRecord[]>(INITIAL_VEHICLES);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [showModal, setShowModal] = useState(false);
  const [docsVehicle, setDocsVehicle] = useState<VehicleRecord | null>(null);

  // Registration Form State
  const [category, setCategory] = useState<VehicleCategory>("4-Wheeler");
  const [reg, setReg] = useState("");
  const [vin, setVin] = useState("");
  const [engineNo, setEngineNo] = useState("");
  const [make, setMake] = useState("Hyundai");
  const [customMake, setCustomMake] = useState(false);
  const [model, setModel] = useState("");
  const [variant, setVariant] = useState("");
  const [year, setYear] = useState("");
  const [fuel, setFuel] = useState("Petrol");
  const [color, setColor] = useState("White");
  const [dailyKm, setDailyKm] = useState("");
  const [dealerName, setDealerName] = useState("");
  const [dealerCode, setDealerCode] = useState("");
  const [dateOfSale, setDateOfSale] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [odExpiry, setOdExpiry] = useState("");
  const [tpExpiry, setTpExpiry] = useState("");
  const [pucExpiry, setPucExpiry] = useState("");
  const [batteryBrand, setBatteryBrand] = useState("");
  const [batterySerial, setBatterySerial] = useState("");
  const [batteryMfg, setBatteryMfg] = useState("");
  const [batteryNtbc, setBatteryNtbc] = useState("");
  const [amcNo, setAmcNo] = useState("");
  const [amcStart, setAmcStart] = useState("");
  const [amcEnd, setAmcEnd] = useState("");

  const filtered = vehicles.filter((v) => {
    const q = search.toLowerCase();
    return (
      v.reg.toLowerCase().includes(q) ||
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.customerName.toLowerCase().includes(q) ||
      v.vin.toLowerCase().includes(q)
    );
  });

  function exportCsv() {
    const rows = [
      ["RegNo", "Category", "Make", "Model", "Variant", "Fuel", "Color", "Customer", "Phone"],
      ...vehicles.map((v) => [
        v.reg,
        v.category,
        v.make,
        v.model,
        v.variant,
        v.fuel,
        v.color,
        v.customerName,
        v.customerPhone,
      ]),
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "z9-vehicles-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!reg.trim()) return;
    const newRec: VehicleRecord = {
      id: String(Date.now()),
      category,
      reg: reg.trim().toUpperCase(),
      vin: vin.trim().toUpperCase() || "N/A",
      make: make || "Custom",
      model: model.trim() || `${make} Vehicle`,
      variant: variant.trim() || "Standard",
      year: year || "2026",
      fuel,
      color,
      customerName: customerName.trim() || "Walk-in Owner",
      customerPhone: customerPhone.trim() || "—",
      odExpiry,
      pucExpiry,
      batteryBrand,
      amcNo,
    };
    setVehicles([newRec, ...vehicles]);
    setShowModal(false);
    setReg("");
    setVin("");
    setEngineNo("");
    setModel("");
    setVariant("");
    setCustomerName("");
    setCustomerPhone("");
  }

  function handleDelete(id: string) {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-medium text-black outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-black">Vehicles</h2>
          <p className="text-sm text-amber-950">
            Manage vehicle details and track complete service records.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-300 bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-yellow-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export Data
          </button>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-semibold text-black shadow-[0_0_16px_rgba(245,197,24,0.45)] hover:bg-yellow-500"
          >
            <Plus className="h-4 w-4" />
            Register Vehicle
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid max-w-xl grid-cols-2 gap-4">
        <div className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-950">Total Vehicles</span>
            <Car className="h-4 w-4 text-yellow-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-black">{vehicles.length}</p>
        </div>
        <div className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-950">Active Vehicles</span>
            <Car className="h-4 w-4 text-yellow-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-black">{vehicles.length}</p>
        </div>
      </div>

      {/* Search & View Toggle */}
      <div className="z9-card-shadow flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-yellow-300 bg-white p-3.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-yellow-600" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by registration number, make, model, customer, VIN..."
            className="w-full rounded-xl border border-yellow-200 bg-white py-2 pl-9 pr-3 text-sm text-black outline-none focus:border-yellow-500"
          />
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-yellow-300 bg-yellow-50 p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === "grid" ? "bg-yellow-400 text-black" : "text-amber-950"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Grid
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === "table" ? "bg-yellow-400 text-black" : "text-amber-950"
            }`}
          >
            <List className="h-3.5 w-3.5" /> Table
          </button>
        </div>
      </div>

      {/* Grid or Table View */}
      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <div
              key={v.id}
              className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 transition hover:-translate-y-0.5"
            >
              <p className="text-sm font-bold text-yellow-700">{v.reg}</p>
              <h3 className="mt-1 text-base font-bold text-black">{v.model}</h3>
              <p className="mt-0.5 text-xs font-medium text-amber-950">
                {v.variant} • {v.year} • {v.fuel} • {v.color}
              </p>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-yellow-200 bg-yellow-50/70 px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-bold text-black">{v.customerName}</p>
                  <p className="text-xs text-amber-950">{v.customerPhone}</p>
                </div>
                <Edit3 className="h-3.5 w-3.5 text-yellow-700" />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setDocsVehicle(v)}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-yellow-300 bg-white py-1.5 text-xs font-semibold text-black hover:bg-yellow-50"
                >
                  <FileText className="h-3.5 w-3.5" /> Docs
                </button>
                <button
                  type="button"
                  onClick={() => setDocsVehicle(v)}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-yellow-300 bg-white py-1.5 text-xs font-semibold text-black hover:bg-yellow-50"
                >
                  <Edit3 className="h-3.5 w-3.5" /> View
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(v.id)}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-yellow-400 bg-yellow-100 py-1.5 text-xs font-semibold text-black hover:bg-yellow-200"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="z9-card-shadow overflow-x-auto rounded-2xl border border-yellow-300 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-yellow-300 bg-yellow-100 text-xs font-bold uppercase text-black">
                <th className="p-3.5">Reg #</th>
                <th className="p-3.5">Model</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Fuel</th>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-yellow-200 last:border-b-0">
                  <td className="p-3.5 font-bold text-yellow-700">{v.reg}</td>
                  <td className="p-3.5 font-semibold">{v.model}</td>
                  <td className="p-3.5">{v.category}</td>
                  <td className="p-3.5">{v.fuel}</td>
                  <td className="p-3.5">{v.customerName}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(v.id)}
                      className="rounded-lg border border-yellow-300 px-2.5 py-1 text-xs font-semibold hover:bg-yellow-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* DOCS / DETAILS MODAL */}
      {docsVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border-2 border-yellow-400 bg-white p-6">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-3">
              <h3 className="text-base font-bold text-black">
                {docsVehicle.reg} — Compliance &amp; Docs
              </h3>
              <button
                type="button"
                onClick={() => setDocsVehicle(null)}
                className="rounded-lg border border-yellow-300 p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p><strong>Model:</strong> {docsVehicle.model} ({docsVehicle.variant})</p>
              <p><strong>VIN / Chassis:</strong> {docsVehicle.vin}</p>
              <p><strong>Customer:</strong> {docsVehicle.customerName} ({docsVehicle.customerPhone})</p>
              <p><strong>Insurance OD Expiry:</strong> {docsVehicle.odExpiry || "On File"}</p>
              <p><strong>PUC Expiry:</strong> {docsVehicle.pucExpiry || "Valid"}</p>
              <p><strong>Battery / AMC:</strong> {docsVehicle.batteryBrand || "OEM"} {docsVehicle.amcNo ? `• AMC #${docsVehicle.amcNo}` : ""}</p>
            </div>
          </div>
        </div>
      )}

      {/* REGISTER NEW VEHICLE MODAL (Matching all 3 reference modal screenshots) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-yellow-400 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-3">
              <h3 className="text-lg font-bold text-black">Register New Vehicle</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-yellow-300 p-1.5 hover:bg-yellow-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleRegister} className="mt-5 space-y-5">
              {/* Vehicle Category */}
              <div>
                <label className="block text-xs font-bold text-black">
                  Vehicle Category *
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategory(c.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition ${
                        category === c.id
                          ? "border-yellow-500 bg-yellow-400 text-black shadow-xs"
                          : "border-yellow-300 bg-white text-black hover:bg-yellow-50"
                      }`}
                    >
                      <p className="text-xs font-bold">{c.id}</p>
                      <p className="text-[11px] opacity-80">{c.sub}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Vehicle Fields */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold">Registration Number *</label>
                  <input required value={reg} onChange={(e) => setReg(clean(e.target.value).toUpperCase())} placeholder="e.g., MH 12 AB 1234" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">VIN / Chassis Number</label>
                  <input value={vin} onChange={(e) => setVin(clean(e.target.value).toUpperCase())} placeholder="VIN / Chassis Number (5-17 chars)" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Engine Number</label>
                  <input value={engineNo} onChange={(e) => setEngineNo(clean(e.target.value).toUpperCase())} placeholder="Enter engine number" className={inputCls} />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold">Make / Brand</label>
                    <button type="button" onClick={() => setCustomMake((p) => !p)} className="text-xs font-semibold text-yellow-700 underline">
                      {customMake ? "Use List" : "Add Manually"}
                    </button>
                  </div>
                  {customMake ? (
                    <input value={make} onChange={(e) => setMake(clean(e.target.value))} placeholder="Enter brand" className={inputCls} />
                  ) : (
                    <select value={make} onChange={(e) => setMake(e.target.value)} className={inputCls}>
                      {BRANDS.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-bold">Model</label>
                  <input value={model} onChange={(e) => setModel(clean(e.target.value))} placeholder="City, Swift, Creta, etc." className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Variant</label>
                  <input value={variant} onChange={(e) => setVariant(clean(e.target.value))} placeholder="VX CVT, ZXI+, etc." className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Year / Reg Date</label>
                  <input type="date" value={year} onChange={(e) => setYear(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Fuel Type</label>
                  <select value={fuel} onChange={(e) => setFuel(e.target.value)} className={inputCls}>
                    {FUEL_TYPES.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold">Color</label>
                  <select value={color} onChange={(e) => setColor(e.target.value)} className={inputCls}>
                    {COLORS.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold">Daily Running (Avg KM / Day)</label>
                  <input type="number" value={dailyKm} onChange={(e) => setDailyKm(e.target.value)} placeholder="e.g., 30" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Dealer Name</label>
                  <input value={dealerName} onChange={(e) => setDealerName(clean(e.target.value))} placeholder="e.g., Z9 Motors" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Dealer Code</label>
                  <input value={dealerCode} onChange={(e) => setDealerCode(clean(e.target.value))} placeholder="e.g., KA050003" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Date of Sale</label>
                  <input type="date" value={dateOfSale} onChange={(e) => setDateOfSale(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Customer Name</label>
                  <input value={customerName} onChange={(e) => setCustomerName(clean(e.target.value))} placeholder="Owner full name" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Customer Phone</label>
                  <input value={customerPhone} onChange={(e) => setCustomerPhone(clean(e.target.value))} placeholder="+91 98765 43210" className={inputCls} />
                </div>
              </div>

              {/* Insurance & PUC */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold">Insurance OD Expiry</label>
                  <input type="date" value={odExpiry} onChange={(e) => setOdExpiry(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">Insurance TP Expiry</label>
                  <input type="date" value={tpExpiry} onChange={(e) => setTpExpiry(e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-bold">PUC Expiry Date</label>
                  <input type="date" value={pucExpiry} onChange={(e) => setPucExpiry(e.target.value)} className={inputCls} />
                </div>
              </div>

              {/* Battery Details */}
              <div className="rounded-xl border border-yellow-300 bg-yellow-50/50 p-4">
                <div className="flex justify-between text-xs font-bold text-black">
                  <span>Battery Details (NTBC / Expiry)</span>
                  <span className="font-medium text-amber-950">NTBC = Next To Be Changed (+3 Years)</span>
                </div>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-4">
                  <input value={batteryBrand} onChange={(e) => setBatteryBrand(clean(e.target.value))} placeholder="Make (e.g., Exide, Amaron)" className={inputCls} />
                  <input value={batterySerial} onChange={(e) => setBatterySerial(clean(e.target.value))} placeholder="Serial (BTX-98234891)" className={inputCls} />
                  <input type="date" value={batteryMfg} onChange={(e) => setBatteryMfg(e.target.value)} className={inputCls} />
                  <input type="date" value={batteryNtbc} onChange={(e) => setBatteryNtbc(e.target.value)} className={inputCls} />
                </div>
              </div>

              {/* AMC Details */}
              <div className="rounded-xl border border-yellow-300 bg-yellow-50/50 p-4">
                <p className="text-xs font-bold text-black">AMC (Annual Maintenance Contract) Details</p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                  <input value={amcNo} onChange={(e) => setAmcNo(clean(e.target.value))} placeholder="AMC No (e.g., 2121)" className={inputCls} />
                  <input type="date" value={amcStart} onChange={(e) => setAmcStart(e.target.value)} className={inputCls} />
                  <input type="date" value={amcEnd} onChange={(e) => setAmcEnd(e.target.value)} className={inputCls} />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-yellow-300 bg-white px-5 py-2.5 text-xs font-semibold text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-yellow-400 px-6 py-2.5 text-xs font-bold text-black shadow-[0_0_16px_rgba(245,197,24,0.45)] hover:bg-yellow-500"
                >
                  Register Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
