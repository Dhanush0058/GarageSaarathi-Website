"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Calendar,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  List,
  Plus,
  Search,
  Truck,
  Wrench,
  X,
} from "lucide-react";

type BookingStatus =
  | "Scheduled"
  | "Confirmed"
  | "Arrived"
  | "In-Progress"
  | "Completed";

type BookingType = "RJC" | "AJC";

interface AppointmentItem {
  id: string;
  day: number;
  time: string;
  customer: string;
  phone: string;
  vehicle: string;
  type: BookingType;
  pickup: boolean;
  status: BookingStatus;
}

const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: "a1",
    day: 13,
    time: "10:30 AM",
    customer: "Sneha Iyer",
    phone: "+91 98450 22110",
    vehicle: "Honda City • KA-03-MM-2211",
    type: "RJC",
    pickup: true,
    status: "Confirmed",
  },
  {
    id: "a2",
    day: 13,
    time: "01:00 PM",
    customer: "Dev Patel",
    phone: "+91 98220 88410",
    vehicle: "Kia Seltos • KA-05-JK-8841",
    type: "RJC",
    pickup: false,
    status: "Scheduled",
  },
  {
    id: "a3",
    day: 15,
    time: "04:15 PM",
    customer: "Neha Verma",
    phone: "+91 99100 30091",
    vehicle: "MG ZS EV • KA-01-EV-3009",
    type: "AJC",
    pickup: true,
    status: "In-Progress",
  },
];

const STATUS_FLOW: BookingStatus[] = [
  "Scheduled",
  "Confirmed",
  "Arrived",
  "In-Progress",
  "Completed",
];

const INITIAL_VEHICLE_SUGGESTIONS = [
  "Hyundai Creta SX • KA-01-MN-4421",
  "Tata Nexon EV Max • MH-12-EV-9012",
  "Royal Enfield Bullet 350 • TG-06-BB-0220",
  "Royal Enfield Hunter 350 • TG-09-BD-5623",
  "Honda City • KA-03-MM-2211",
  "Kia Seltos • KA-05-JK-8841",
  "MG ZS EV • KA-01-EV-3009",
  "Maruti Suzuki Swift • TN-09-CD-7740",
];

export function AppointmentsModule() {
  const [items, setItems] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [vehicleOptions, setVehicleOptions] = useState<string[]>(INITIAL_VEHICLE_SUGGESTIONS);
  const [vehicleDropdownOpen, setVehicleDropdownOpen] = useState(false);
  const [vehicleQuery, setVehicleQuery] = useState("");
  const vehicleDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (
        vehicleDropdownRef.current &&
        !vehicleDropdownRef.current.contains(e.target as Node)
      ) {
        setVehicleDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [typeFilter, setTypeFilter] = useState<"ALL" | BookingType>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [pickupOnly, setPickupOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [showBookModal, setShowBookModal] = useState(false);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [day, setDay] = useState("13");
  const [time, setTime] = useState("11:30 AM");
  const [bookingType, setBookingType] = useState<BookingType>("RJC");
  const [pickup, setPickup] = useState(true);

  const filtered = items.filter((a) => {
    if (typeFilter !== "ALL" && a.type !== typeFilter) return false;
    if (statusFilter !== "ALL" && a.status !== statusFilter) return false;
    if (pickupOnly && !a.pickup) return false;
    const q = search.toLowerCase();
    return (
      a.customer.toLowerCase().includes(q) ||
      a.phone.toLowerCase().includes(q) ||
      a.vehicle.toLowerCase().includes(q)
    );
  });

  const pendingCount = items.filter((i) => i.status === "Scheduled").length;
  const inProgressCount = items.filter((i) => i.status === "In-Progress").length;
  const pickupsCount = items.filter((i) => i.pickup).length;
  const completedCount = items.filter((i) => i.status === "Completed").length;

  function cycleStatus(id: string) {
    setItems((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = STATUS_FLOW[(STATUS_FLOW.indexOf(a.status) + 1) % STATUS_FLOW.length];
        return { ...a, status: next };
      })
    );
  }

  function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !vehicle.trim()) return;
    setItems([
      {
        id: String(Date.now()),
        day: Math.min(31, Math.max(1, Number(day) || 13)),
        time,
        customer: customer.trim(),
        phone: phone.trim() || "+91 98765 43210",
        vehicle: vehicle.trim(),
        type: bookingType,
        pickup,
        status: "Scheduled",
      },
      ...items,
    ]);
    setShowBookModal(false);
    setCustomer("");
    setPhone("");
    setVehicle("");
  }

  const daysInDec = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-black">
            <CalendarCheck className="h-5 w-5 text-yellow-600" />
            Appointments &amp; Pickup-Drop
          </h2>
          <p className="text-sm text-amber-950">
            Manage daily customer bookings, service time slots, and doorstep vehicle pickup &amp; delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-yellow-300 bg-yellow-50 p-1">
            <button
              type="button"
              onClick={() => setView("calendar")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                view === "calendar" ? "bg-white text-black shadow-2xs" : "text-amber-950"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" /> Calendar View
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                view === "list" ? "bg-white text-black shadow-2xs" : "text-amber-950"
              }`}
            >
              <List className="h-3.5 w-3.5" /> List View
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowBookModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-bold text-black shadow-[0_0_16px_rgba(245,197,24,0.45)] hover:bg-yellow-500"
          >
            <Plus className="h-4 w-4" /> Book Appointment
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Today's Bookings", val: items.length, icon: Calendar },
          { label: "Pending Confirmations", val: pendingCount, icon: Clock },
          { label: "In-Progress Vehicles", val: inProgressCount, icon: Wrench },
          { label: "Today's Pickups", val: pickupsCount, icon: Truck },
          { label: "Completed / Converted", val: completedCount, icon: CalendarCheck },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-950">{k.label}</span>
                <Icon className="h-4 w-4 text-yellow-600" />
              </div>
              <p className="mt-2 text-2xl font-bold text-black">{k.val}</p>
            </div>
          );
        })}
      </div>

      {/* Type Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-yellow-300 bg-yellow-50 p-1">
        {[
          { id: "ALL" as const, label: `All Bookings (${items.length})` },
          { id: "RJC" as const, label: `RJC (Mechanical) (${items.filter((i) => i.type === "RJC").length})` },
          { id: "AJC" as const, label: `AJC (Accidental) (${items.filter((i) => i.type === "AJC").length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTypeFilter(t.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              typeFilter === t.id ? "bg-white text-black shadow-2xs" : "text-amber-950"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="z9-card-shadow flex flex-wrap items-center gap-3 rounded-2xl border border-yellow-300 bg-white p-3.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-yellow-600" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, phone, vehicle number..."
            className="w-full rounded-xl border border-yellow-200 bg-white py-2 pl-9 pr-3 text-sm text-black outline-none focus:border-yellow-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-yellow-300 bg-white px-3 py-2 text-xs font-semibold text-black"
        >
          <option value="ALL">All Active Status</option>
          {STATUS_FLOW.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setPickupOnly((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
            pickupOnly ? "border-yellow-500 bg-yellow-400 text-black" : "border-yellow-300 bg-white text-black"
          }`}
        >
          <Truck className="h-3.5 w-3.5" /> Pickup Only
        </button>
      </div>

      {/* Calendar or List View */}
      {view === "calendar" ? (
        <div className="z9-card-shadow overflow-hidden rounded-2xl border border-yellow-300 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-yellow-200 px-5 py-3.5">
            <span className="text-base font-bold text-black">December 2026</span>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-950">
              <span>• Scheduled</span>
              <span>• Confirmed</span>
              <span>• In-Progress</span>
              <span>• Completed</span>
            </div>
          </div>
          <div className="grid grid-cols-7 border-b border-yellow-200 bg-yellow-50 text-center text-xs font-bold uppercase text-amber-950">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <div key={d} className="py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-yellow-200">
            <div className="min-h-[84px] bg-yellow-50/30 p-2 text-xs text-amber-950/50">29</div>
            <div className="min-h-[84px] bg-yellow-50/30 p-2 text-xs text-amber-950/50">30</div>
            {daysInDec.map((d) => {
              const dayBookings = filtered.filter((b) => b.day === d);
              return (
                <div key={d} className="min-h-[84px] p-1.5 sm:p-2">
                  <span className={`text-xs font-bold ${d === 13 ? "inline-flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-black" : "text-black"}`}>
                    {d}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayBookings.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => cycleStatus(b.id)}
                        className="block w-full truncate rounded-md bg-yellow-400 px-1.5 py-0.5 text-left text-[11px] font-bold text-black hover:bg-yellow-500"
                        title={`${b.time} ${b.customer} (${b.status}) — click to advance`}
                      >
                        {b.time} • {b.customer}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <div
              key={a.id}
              className="z9-card-shadow flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-yellow-300 bg-white px-5 py-4"
            >
              <div>
                <p className="text-sm font-bold text-black">
                  Dec {a.day}, {a.time} — {a.customer} ({a.type})
                </p>
                <p className="text-xs font-medium text-amber-950">
                  {a.vehicle} • {a.pickup ? "Doorstep Pickup & Drop" : "Walk-in"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => cycleStatus(a.id)}
                className="rounded-full border border-yellow-500 bg-yellow-400 px-3.5 py-1 text-xs font-bold text-black hover:bg-yellow-500"
              >
                {a.status}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* BOOK APPOINTMENT MODAL */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border-2 border-yellow-400 bg-white p-6">
            <div className="flex items-center justify-between border-b border-yellow-200 pb-3">
              <h3 className="text-base font-bold text-black">New Appointment Booking</h3>
              <button type="button" onClick={() => setShowBookModal(false)} className="rounded-lg border border-yellow-300 p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleBook} className="mt-4 space-y-3">
              <input required value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Customer Name *" className="w-full rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp" className="w-full rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
              {/* Searchable Creatable Vehicle Dropdown */}
              <div ref={vehicleDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setVehicleDropdownOpen((p) => !p)}
                  className="flex w-full items-center justify-between rounded-xl border border-yellow-300 bg-white px-3 py-2 text-left text-sm font-medium text-black outline-none focus:border-yellow-500"
                >
                  <span className={vehicle ? "text-black" : "text-amber-950/60"}>
                    {vehicle || "Select or add vehicle *"}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-yellow-600 transition-transform ${
                      vehicleDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {vehicleDropdownOpen && (
                  <div className="z9-card-shadow absolute left-0 right-0 z-50 mt-1 overflow-hidden rounded-xl border-2 border-yellow-400 bg-white">
                    <div className="flex items-center gap-2 border-b border-yellow-200 bg-yellow-50/70 px-3 py-2">
                      <Search className="h-3.5 w-3.5 text-yellow-600" />
                      <input
                        type="text"
                        autoFocus
                        value={vehicleQuery}
                        onChange={(e) => setVehicleQuery(e.target.value.replace(/[<>]/g, ""))}
                        placeholder="Search vehicle or type new..."
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                    <div className="max-h-40 overflow-y-auto py-1">
                      {vehicleOptions
                        .filter((opt) =>
                          opt.toLowerCase().includes(vehicleQuery.trim().toLowerCase())
                        )
                        .map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setVehicle(opt);
                              setVehicleQuery("");
                              setVehicleDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold hover:bg-yellow-50 ${
                              opt === vehicle ? "bg-yellow-100" : ""
                            }`}
                          >
                            <span>{opt}</span>
                            {opt === vehicle && <Check className="h-3.5 w-3.5 text-yellow-700" />}
                          </button>
                        ))}
                    </div>
                    {vehicleQuery.trim() &&
                      !vehicleOptions.some(
                        (o) => o.toLowerCase() === vehicleQuery.trim().toLowerCase()
                      ) && (
                        <div className="border-t border-yellow-200 bg-yellow-50 p-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const val = vehicleQuery.trim();
                              setVehicleOptions((prev) => [val, ...prev]);
                              setVehicle(val);
                              setVehicleQuery("");
                              setVehicleDropdownOpen(false);
                            }}
                            className="flex w-full items-center gap-1.5 rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-semibold text-black hover:bg-yellow-500"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            + Add new vehicle: &ldquo;{vehicleQuery.trim()}&rdquo;
                          </button>
                        </div>
                      )}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <input type="number" min={1} max={31} value={day} onChange={(e) => setDay(e.target.value)} placeholder="Dec Day (1-31)" className="rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
                <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time (e.g. 11:30 AM)" className="rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <select value={bookingType} onChange={(e) => setBookingType(e.target.value as BookingType)} className="rounded-xl border border-yellow-300 px-3 py-2 text-xs font-semibold">
                  <option value="RJC">RJC (Mechanical)</option>
                  <option value="AJC">AJC (Accidental)</option>
                </select>
                <label className="flex items-center gap-2 text-xs font-semibold text-black">
                  <input type="checkbox" checked={pickup} onChange={(e) => setPickup(e.target.checked)} className="accent-yellow-500" />
                  Doorstep Pickup
                </label>
              </div>
              <button type="submit" className="w-full rounded-xl bg-yellow-400 py-2.5 text-sm font-bold text-black hover:bg-yellow-500">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
