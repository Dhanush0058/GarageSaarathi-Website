"use client";

import React, { useState } from "react";
import {
  Activity,
  BellRing,
  CalendarCheck,
  Car,
  Check,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  Gauge,
  Image as ImageIcon,
  Landmark,
  Plus,
  ShieldCheck,
  Wallet,
  Wrench,
} from "lucide-react";

const cardCls =
  "z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-5 sm:p-6";
const btnGoldCls =
  "inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_14px_rgba(245,197,24,0.4)] transition hover:bg-yellow-500";
const inputCls =
  "rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-semibold text-black outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200";

/* 1. SERVICE MONITORING (LIVE BAYS) */
export function ServiceMonitoringView() {
  const [bays, setBays] = useState([
    { bay: "Bay 01", vehicle: "KA-01-MN-4421 • Creta", tech: "Vikram S.", stage: "Lift & Brake Service", elapsed: "42 min" },
    { bay: "Bay 02", vehicle: "MH-12-EV-9012 • Nexon EV", tech: "Imran K.", stage: "HV Battery Scan", elapsed: "28 min" },
    { bay: "Bay 03", vehicle: "DL-04-AB-1189 • Classic 350", tech: "Suresh P.", stage: "Final Wash & QC", elapsed: "1h 15m" },
    { bay: "Bay 04", vehicle: "TN-09-CD-7740 • Swift", tech: "Manoj R.", stage: "Awaiting Parts", elapsed: "12 min" },
  ]);

  const stages = ["Diagnostics", "Lift & Brake Service", "HV Battery Scan", "Final Wash & QC", "Ready"];

  function cycleStage(idx: number) {
    setBays((prev) =>
      prev.map((b, i) => {
        if (i !== idx) return b;
        const next = stages[(stages.indexOf(b.stage) + 1) % stages.length];
        return { ...b, stage: next };
      })
    );
  }

  return (
    <div className={cardCls}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-black">
            <Activity className="h-5 w-5 text-yellow-600" />
            Live Bay &amp; Service Monitoring
          </h2>
          <p className="text-sm text-amber-950">
            Real-time workshop bay occupancy. Click any stage pill to update progress.
          </p>
        </div>
        <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-semibold text-black">
          4 / 4 Bays Active
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {bays.map((b, idx) => (
          <div key={b.bay} className="rounded-2xl border border-yellow-300 bg-yellow-50/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-black">{b.bay}</span>
              <span className="text-[11px] font-bold text-amber-950">{b.elapsed}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-black">{b.vehicle}</p>
            <p className="mt-0.5 text-sm font-medium text-amber-950">Tech: {b.tech}</p>
            <button
              type="button"
              onClick={() => cycleStage(idx)}
              className="mt-3 w-full rounded-xl border border-yellow-500 bg-yellow-400 px-3 py-1.5 text-sm font-semibold text-black transition hover:bg-yellow-500"
            >
              {b.stage}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 2. VEHICLE EXIT PASS */
export function ExitPassView() {
  const [passes, setPasses] = useState([
    { id: "GP-901", reg: "DL-04-AB-1189", customer: "Rohan Sharma", billStatus: "Paid", guard: "Verified" },
    { id: "GP-902", reg: "KA-01-MN-4421", customer: "Arjun Mehta", billStatus: "Pending", guard: "Awaiting" },
  ]);
  const [reg, setReg] = useState("");
  const [customer, setCustomer] = useState("");
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function issuePass(e: React.FormEvent) {
    e.preventDefault();
    const cleanReg = reg.replace(/[<>]/g, "").trim().toUpperCase();
    const cleanCustomer = customer.replace(/[<>]/g, "").trim();

    if (!cleanReg || !cleanCustomer) {
      setNotice({ type: "err", text: "Please enter both Vehicle Reg and Customer Name." });
      return;
    }

    const id = `GP-${Math.floor(903 + Math.random() * 90)}`;
    setPasses([
      {
        id,
        reg: cleanReg,
        customer: cleanCustomer,
        billStatus: "Paid",
        guard: "Verified",
      },
      ...passes,
    ]);
    setReg("");
    setCustomer("");
    setNotice({ type: "ok", text: `Gate Pass ${id} issued for ${cleanReg} (${cleanCustomer}).` });
  }

  function toggleBilling(id: string) {
    setPasses((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, billStatus: p.billStatus === "Paid" ? "Pending" : "Paid" } : p
      )
    );
  }

  function toggleGuard(id: string) {
    setPasses((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, guard: p.guard === "Verified" ? "Awaiting" : "Verified" } : p
      )
    );
  }

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <ShieldCheck className="h-5 w-5 text-yellow-600" />
        Digital Vehicle Exit Pass
      </h2>
      <p className="text-sm text-amber-950">
        Security gate verification ensuring no vehicle exits without billing clearance.
      </p>

      <form onSubmit={issuePass} className="mt-4 flex flex-wrap items-center gap-2.5">
        <input
          required
          value={reg}
          onChange={(e) => setReg(e.target.value)}
          placeholder="Vehicle Reg (KA-01-XX-1234)"
          className={inputCls}
        />
        <input
          required
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Customer Name"
          className={inputCls}
        />
        <button type="submit" className={btnGoldCls}>
          <Plus className="h-4 w-4" /> Issue Gate Pass
        </button>
      </form>

      {notice && (
        <div
          className={`mt-3 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
            notice.type === "ok"
              ? "border-yellow-400 bg-yellow-100 text-black"
              : "border-yellow-500 bg-yellow-50 text-amber-950"
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-yellow-300 bg-yellow-100 text-xs font-bold uppercase text-black">
              <th className="p-3">Pass #</th>
              <th className="p-3">Vehicle</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Billing</th>
              <th className="p-3">Gate Security</th>
            </tr>
          </thead>
          <tbody>
            {passes.map((p) => (
              <tr key={p.id} className="border-b border-yellow-200 last:border-b-0">
                <td className="p-3 font-semibold">{p.id}</td>
                <td className="p-3 font-bold">{p.reg}</td>
                <td className="p-3">{p.customer}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleBilling(p.id)}
                    className="rounded-full border border-yellow-300 bg-yellow-100 px-3 py-1 text-xs font-bold text-black hover:bg-yellow-200"
                  >
                    {p.billStatus}
                  </button>
                </td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => toggleGuard(p.id)}
                    className="rounded-full border border-yellow-500 bg-yellow-400 px-3 py-1 text-xs font-semibold text-black hover:bg-yellow-500"
                  >
                    {p.guard}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 3. TEST DRIVES */
export function TestDrivesView() {
  const [logs, setLogs] = useState([
    { reg: "KA-01-MN-4421", driver: "Vikram S.", odoOut: "42,510 km", odoIn: "42,518 km", result: "Smooth — No Noise" },
    { reg: "TN-09-CD-7740", driver: "Manoj R.", odoOut: "61,200 km", odoIn: "In Progress", result: "Clutch Bite Check" },
  ]);
  const [reg, setReg] = useState("");
  const [driver, setDriver] = useState("Vikram S.");

  function addLog(e: React.FormEvent) {
    e.preventDefault();
    if (!reg.trim()) return;
    setLogs([{ reg: reg.toUpperCase(), driver, odoOut: "18,400 km", odoIn: "In Progress", result: "Road Test Started" }, ...logs]);
    setReg("");
  }

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <Gauge className="h-5 w-5 text-yellow-600" />
        Road Test &amp; Test Drive Log
      </h2>
      <form onSubmit={addLog} className="mt-4 flex flex-wrap gap-2.5">
        <input value={reg} onChange={(e) => setReg(e.target.value)} placeholder="Vehicle Reg" className={inputCls} />
        <input value={driver} onChange={(e) => setDriver(e.target.value)} placeholder="Driver / Technician" className={inputCls} />
        <button type="submit" className={btnGoldCls}><Plus className="h-4 w-4" /> Log Test Drive</button>
      </form>
      <div className="mt-4 space-y-2.5">
        {logs.map((l, i) => (
          <div key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-yellow-200 bg-yellow-50/40 px-4 py-3 text-xs">
            <div><strong className="text-sm text-black">{l.reg}</strong> • Driver: {l.driver}</div>
            <div className="font-semibold text-amber-950">Out: {l.odoOut} → In: {l.odoIn}</div>
            <span className="rounded-full bg-yellow-400 px-3 py-1 font-semibold text-black">{l.result}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. APPOINTMENTS */
export function AppointmentsView() {
  const [items, setItems] = useState([
    { time: "10:30 AM", customer: "Sneha Iyer", vehicle: "Honda City • KA-03-MM-2211", mode: "Pickup & Drop", status: "Confirmed" },
    { time: "01:00 PM", customer: "Dev Patel", vehicle: "Kia Seltos • KA-05-JK-8841", mode: "Walk-in", status: "Pending" },
    { time: "04:15 PM", customer: "Neha Verma", vehicle: "MG ZS EV • KA-01-EV-3009", mode: "Pickup & Drop", status: "Confirmed" },
  ]);

  function toggleStatus(idx: number) {
    setItems((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, status: a.status === "Confirmed" ? "Arrived" : "Confirmed" } : a))
    );
  }

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <CalendarCheck className="h-5 w-5 text-yellow-600" />
        Appointments &amp; Pickup-Drop Schedule
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((a, idx) => (
          <div key={idx} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-yellow-300 bg-white px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-black">{a.time} — {a.customer}</p>
              <p className="text-sm text-amber-950">{a.vehicle} • {a.mode}</p>
            </div>
            <button type="button" onClick={() => toggleStatus(idx)} className={btnGoldCls}>
              {a.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. VEHICLES DIRECTORY */
export function VehiclesView() {
  const vehicles = [
    { reg: "KA-01-MN-4421", model: "Hyundai Creta SX", fuel: "Diesel", odo: "42,500 km", owner: "Arjun Mehta" },
    { reg: "MH-12-EV-9012", model: "Tata Nexon EV Max", fuel: "Electric", odo: "19,200 km", owner: "Priya Nair" },
    { reg: "DL-04-AB-1189", model: "Royal Enfield Classic 350", fuel: "Petrol", odo: "14,800 km", owner: "Rohan Sharma" },
    { reg: "TN-09-CD-7740", model: "Maruti Suzuki Swift", fuel: "Petrol", odo: "61,200 km", owner: "Karthik R." },
  ];
  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <Car className="h-5 w-5 text-yellow-600" />
        Registered Vehicle Directory
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {vehicles.map((v) => (
          <div key={v.reg} className="rounded-2xl border border-yellow-300 bg-yellow-50/40 p-4">
            <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-semibold text-black">{v.fuel}</span>
            <p className="mt-2.5 text-sm font-bold text-black">{v.reg}</p>
            <p className="text-xs font-bold text-amber-950">{v.model}</p>
            <div className="mt-3 border-t border-yellow-200 pt-2 text-sm font-semibold text-black">
              <p>Owner: {v.owner}</p>
              <p>Odo: {v.odo}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 6. VEHICLE INSPECTIONS (DVI) */
export function InspectionsView() {
  const [checks, setChecks] = useState([
    { part: "Front & Rear Brake Pads", state: "Attention" },
    { part: "Tyre Tread & Pressure", state: "Pass" },
    { part: "12V Battery Health", state: "Pass" },
    { part: "Engine Oil & Coolant", state: "Replace" },
    { part: "AC Cooling & Cabin Filter", state: "Pass" },
    { part: "Suspension & Bushings", state: "Attention" },
  ]);

  const states = ["Pass", "Attention", "Replace"];

  function cycle(idx: number) {
    setChecks((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, state: states[(states.indexOf(c.state) + 1) % states.length] } : c))
    );
  }

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <ClipboardCheck className="h-5 w-5 text-yellow-600" />
        Digital Vehicle Inspection (DVI) Checklist
      </h2>
      <p className="text-sm text-amber-950">Tap any inspection point to cycle Pass → Attention → Replace.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {checks.map((c, idx) => (
          <div key={c.part} className="flex items-center justify-between rounded-xl border border-yellow-300 bg-white px-4 py-3">
            <span className="text-sm font-semibold text-black">{c.part}</span>
            <button
              type="button"
              onClick={() => cycle(idx)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                c.state === "Pass"
                  ? "border border-yellow-400 bg-yellow-100 text-black"
                  : c.state === "Attention"
                    ? "bg-yellow-400 text-black"
                    : "bg-black text-yellow-400"
              }`}
            >
              {c.state}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 7. SERVICES CATALOG */
export function ServicesCatalogView() {
  const [catalog, setCatalog] = useState([
    { name: "Periodic Full Service (Synthetic)", cat: "Periodic", hrs: "2.5 hrs", price: 3499 },
    { name: "4-Wheel Laser Alignment & Balancing", cat: "Tyres", hrs: "1.0 hr", price: 1299 },
    { name: "AC Gas Refill & Coil Sanitization", cat: "AC & Electrical", hrs: "1.5 hrs", price: 1850 },
    { name: "EV High-Voltage Health Diagnostics", cat: "EV", hrs: "1.0 hr", price: 1499 },
  ]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("1500");

  function addService(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setCatalog([{ name, cat: "Custom", hrs: "1.5 hrs", price: Number(price) || 0 }, ...catalog]);
    setName("");
  }

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <Wrench className="h-5 w-5 text-yellow-600" />
        Workshop Services &amp; Rate Card
      </h2>
      <form onSubmit={addService} className="mt-4 flex flex-wrap gap-2.5">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New Service Name" className={inputCls} />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Rate (₹)" className={inputCls} />
        <button type="submit" className={btnGoldCls}><Plus className="h-4 w-4" /> Add Service</button>
      </form>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {catalog.map((s, i) => (
          <div key={i} className="flex items-center justify-between rounded-xl border border-yellow-300 bg-yellow-50/40 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-black">{s.name}</p>
              <p className="text-sm text-amber-950">{s.cat} • Est. {s.hrs}</p>
            </div>
            <span className="text-sm font-bold text-black">₹{s.price.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 8. MEDIA GALLERY */
export function MediaGalleryView() {
  const media = [
    { job: "Z9-4821", title: "Front Brake Rotor Wear (Before)", tag: "Before" },
    { job: "Z9-4821", title: "New Ceramic Pad Assembly (After)", tag: "After" },
    { job: "Z9-4822", title: "EV Coolant Line Inspection", tag: "Inspection" },
    { job: "Z9-4823", title: "Detailing & Ceramic Finish", tag: "After" },
  ];
  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <ImageIcon className="h-5 w-5 text-yellow-600" />
        Before &amp; After Inspection Media Gallery
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {media.map((m, i) => (
          <div key={i} className="rounded-2xl border border-yellow-300 bg-yellow-50/50 p-4">
            <div className="flex h-28 items-center justify-center rounded-xl border border-dashed border-yellow-400 bg-white">
              <ImageIcon className="h-8 w-8 text-yellow-500" />
            </div>
            <span className="mt-3 inline-block rounded-full bg-yellow-400 px-2.5 py-0.5 text-[10px] font-semibold text-black">
              {m.tag} • {m.job}
            </span>
            <p className="mt-1.5 text-sm font-semibold text-black">{m.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 9. PAYMENTS & FINANCE */
export function PaymentsView() {
  const txns = [
    { id: "PAY-701", job: "Z9-4823", mode: "UPI", amount: 4100, status: "Settled" },
    { id: "PAY-702", job: "Z9-4821", mode: "Card", amount: 5000, status: "Advance" },
    { id: "PAY-703", job: "Counter Sale", mode: "Cash", amount: 2450, status: "Settled" },
  ];
  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <Wallet className="h-5 w-5 text-yellow-600" />
        Payments &amp; Daily Finance Ledger
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-4"><p className="text-xs font-bold text-amber-950">Today&apos;s UPI / Card</p><p className="text-2xl font-bold">₹9,100</p></div>
        <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-4"><p className="text-xs font-bold text-amber-950">Cash Drawer</p><p className="text-2xl font-bold">₹2,450</p></div>
        <div className="rounded-xl border border-yellow-400 bg-yellow-400 p-4"><p className="text-xs font-bold text-black">Pending Receivables</p><p className="text-2xl font-bold">₹18,000</p></div>
      </div>
      <div className="mt-4 space-y-2">
        {txns.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-xl border border-yellow-200 px-4 py-3 text-xs font-bold">
            <span>{t.id} • {t.job} ({t.mode})</span>
            <span className="font-bold">₹{t.amount.toLocaleString("en-IN")} • {t.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 10. LOANS & CREDIT */
export function LoansView() {
  const [accounts, setAccounts] = useState([
    { party: "Apex Fleet Logistics (Corporate Credit)", due: 24500, dueDate: "2026-12-20", settled: false },
    { party: "Sri Balaji Auto Spares (Vendor Payable)", due: 12800, dueDate: "2026-12-18", settled: false },
  ]);

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <Landmark className="h-5 w-5 text-yellow-600" />
        Customer Credit &amp; Loans Tracker
      </h2>
      <div className="mt-4 space-y-3">
        {accounts.map((a, idx) => (
          <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-yellow-300 bg-white px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-black">{a.party}</p>
              <p className="text-sm text-amber-950">Due: ₹{a.due.toLocaleString("en-IN")} • By {a.dueDate}</p>
            </div>
            <button
              type="button"
              onClick={() => setAccounts((p) => p.map((item, i) => (i === idx ? { ...item, settled: !item.settled } : item)))}
              className={btnGoldCls}
            >
              <Check className="h-3.5 w-3.5" />
              {a.settled ? "Settled" : "Mark Settled"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 11. GST BILLING & CA EXPORTS */
export function GstBillingView() {
  const invoices = [
    { inv: "Z9-INV-2041", job: "Z9-4821", subtotal: 7161, gst: 1289, total: 8450 },
    { inv: "Z9-INV-2042", job: "Z9-4822", subtotal: 4407, gst: 793, total: 5200 },
    { inv: "Z9-INV-2043", job: "Z9-4823", subtotal: 3475, gst: 625, total: 4100 },
  ];

  function exportCsv() {
    const rows = [
      ["Invoice", "JobCard", "Subtotal", "GST_18%", "Total"],
      ...invoices.map((i) => [i.inv, i.job, String(i.subtotal), String(i.gst), String(i.total)]),
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "z9-gstr1-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={cardCls}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-black">
            <FileSpreadsheet className="h-5 w-5 text-yellow-600" />
            GST Billing &amp; CA Export Center
          </h2>
          <p className="text-sm text-amber-950">CGST/SGST breakdown ready for monthly GSTR-1 filing.</p>
        </div>
        <button type="button" onClick={exportCsv} className={btnGoldCls}>
          <Download className="h-4 w-4" /> Export CA CSV
        </button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-yellow-300 bg-yellow-100 text-[11px] font-bold uppercase">
              <th className="p-3">Invoice #</th>
              <th className="p-3">Job #</th>
              <th className="p-3">Taxable</th>
              <th className="p-3">GST (18%)</th>
              <th className="p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((i) => (
              <tr key={i.inv} className="border-b border-yellow-200 last:border-b-0">
                <td className="p-3 font-semibold">{i.inv}</td>
                <td className="p-3">{i.job}</td>
                <td className="p-3">₹{i.subtotal.toLocaleString("en-IN")}</td>
                <td className="p-3">₹{i.gst.toLocaleString("en-IN")}</td>
                <td className="p-3 font-bold">₹{i.total.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 12. WHATSAPP ALERTS */
export function WhatsAppAlertsView() {
  const [alerts, setAlerts] = useState([
    { customer: "Rohan Sharma", type: "Vehicle Ready for Delivery (Z9-4823)", sent: true },
    { customer: "Arjun Mehta", type: "Live Job Card Link Shared (Z9-4821)", sent: true },
    { customer: "Karthik R.", type: "90-Day Periodic Service Due Reminder", sent: false },
  ]);

  return (
    <div className={cardCls}>
      <h2 className="flex items-center gap-2 text-lg font-bold text-black">
        <BellRing className="h-5 w-5 text-yellow-600" />
        Automated WhatsApp Service Alerts
      </h2>
      <div className="mt-4 space-y-3">
        {alerts.map((a, idx) => (
          <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-yellow-300 bg-white px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-black">{a.customer}</p>
              <p className="text-sm text-amber-950">{a.type}</p>
            </div>
            <button
              type="button"
              onClick={() => setAlerts((p) => p.map((x, i) => (i === idx ? { ...x, sent: true } : x)))}
              className={btnGoldCls}
            >
              {a.sent ? "Sent ✓" : "Send WhatsApp"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
