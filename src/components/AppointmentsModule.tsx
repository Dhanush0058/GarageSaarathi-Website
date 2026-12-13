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
  Send,
  Truck,
  User,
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
  drop: boolean;
  status: BookingStatus;
  bookedBy?: string;
  source?: string;
  note?: string;
}

const INITIAL_APPOINTMENTS: AppointmentItem[] = [
  {
    id: "a1",
    day: 13,
    time: "10:00 AM - 11:00 AM",
    customer: "Sneha Iyer",
    phone: "+91 98450 22110",
    vehicle: "Honda City • KA-03-MM-2211",
    type: "RJC",
    pickup: true,
    drop: true,
    status: "Confirmed",
    bookedBy: "Workshop Admin (You)",
    source: "Walk-in",
  },
  {
    id: "a2",
    day: 13,
    time: "01:00 PM - 02:00 PM",
    customer: "Dev Patel",
    phone: "+91 98220 88410",
    vehicle: "Kia Seltos • KA-05-JK-8841",
    type: "RJC",
    pickup: false,
    drop: false,
    status: "Scheduled",
    bookedBy: "Vikram S.",
    source: "Referral",
  },
  {
    id: "a3",
    day: 15,
    time: "04:00 PM - 05:00 PM",
    customer: "Neha Verma",
    phone: "+91 99100 30091",
    vehicle: "MG ZS EV • KA-01-EV-3009",
    type: "AJC",
    pickup: true,
    drop: false,
    status: "In-Progress",
    bookedBy: "Workshop Admin (You)",
    source: "Instagram",
  },
];

const STATUS_FLOW: BookingStatus[] = [
  "Scheduled",
  "Confirmed",
  "Arrived",
  "In-Progress",
  "Completed",
];

const INITIAL_CUSTOMERS = [
  "Sneha Iyer (+91 98450 22110)",
  "Dev Patel (+91 98220 88410)",
  "Neha Verma (+91 99100 30091)",
  "Arjun Mehta (+91 98450 11223)",
  "Priya Nair (+91 98220 33445)",
  "Rohan Sharma (+91 99100 55667)",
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

const TIME_SLOTS = [
  "08:00 AM - 09:00 AM",
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "04:00 PM - 05:00 PM",
];

function clean(v: string): string {
  return v.replace(/[<>]/g, "");
}

interface SearchableAddSelectProps {
  value: string;
  options: string[];
  placeholder: string;
  addLabel: string;
  onSelect: (val: string) => void;
  onAdd: (val: string) => void;
}

function SearchableAddSelect({
  value,
  options,
  placeholder,
  addLabel,
  onSelect,
  onAdd,
}: SearchableAddSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const trimmed = clean(query).trim();
  const filtered = options.filter((o) =>
    o.toLowerCase().includes(trimmed.toLowerCase())
  );
  const exists = options.some(
    (o) => o.toLowerCase() === trimmed.toLowerCase()
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="mt-1.5 flex w-full items-center justify-between rounded-xl border border-yellow-300 bg-white px-3 py-2.5 text-left text-sm font-medium text-black outline-none focus:border-yellow-500"
      >
        <span className={value ? "truncate text-black" : "text-amber-950/60"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-yellow-600 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="z9-card-shadow absolute left-0 right-0 z-50 mt-1 overflow-hidden rounded-xl border-2 border-yellow-400 bg-white">
          <div className="flex items-center gap-2 border-b border-yellow-200 bg-yellow-50/70 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-yellow-600" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(clean(e.target.value))}
              placeholder="Search or type new..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <div className="max-h-40 overflow-y-auto py-1">
            {filtered.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onSelect(opt);
                  setQuery("");
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold hover:bg-yellow-50 ${
                  opt === value ? "bg-yellow-100" : ""
                }`}
              >
                <span className="truncate">{opt}</span>
                {opt === value && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-yellow-700" />
                )}
              </button>
            ))}
          </div>
          {trimmed && !exists && (
            <div className="border-t border-yellow-200 bg-yellow-50 p-1.5">
              <button
                type="button"
                onClick={() => {
                  onAdd(trimmed);
                  onSelect(trimmed);
                  setQuery("");
                  setOpen(false);
                }}
                className="flex w-full items-center gap-1.5 rounded-lg bg-yellow-400 px-3 py-1.5 text-xs font-semibold text-black hover:bg-yellow-500"
              >
                <Plus className="h-3.5 w-3.5" />
                {addLabel}: &ldquo;{trimmed}&rdquo;
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function AppointmentsModule() {
  const [items, setItems] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [customerOptions, setCustomerOptions] =
    useState<string[]>(INITIAL_CUSTOMERS);
  const [vehicleOptions, setVehicleOptions] = useState<string[]>(
    INITIAL_VEHICLE_SUGGESTIONS
  );

  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [typeFilter, setTypeFilter] = useState<"ALL" | BookingType>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [pickupOnly, setPickupOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [showBookModal, setShowBookModal] = useState(false);

  // Modal Form State
  const [bookingType, setBookingType] = useState<BookingType>("RJC");
  const [customer, setCustomer] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [dateStr, setDateStr] = useState("2026-12-13");
  const [timeSlot, setTimeSlot] = useState("09:00 AM - 10:00 AM");
  const [bookingStatus, setBookingStatus] =
    useState<BookingStatus>("Scheduled");
  const [bookedBy, setBookedBy] = useState("Workshop Admin (You)");
  const [source, setSource] = useState("");
  const [duration, setDuration] = useState<"30m" | "45m" | "1h" | "2h">("1h");
  const [customSlotMode, setCustomSlotMode] = useState(false);
  const [note, setNote] = useState("");
  const [pickup, setPickup] = useState(false);
  const [drop, setDrop] = useState(false);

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
        const next =
          STATUS_FLOW[(STATUS_FLOW.indexOf(a.status) + 1) % STATUS_FLOW.length];
        return { ...a, status: next };
      })
    );
  }

  function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !vehicle.trim()) return;
    const dayNum = Number(dateStr.split("-")[2]) || 13;
    const nameOnly = customer.split("(")[0].trim();
    const phoneMatch = customer.match(/\(([^)]+)\)/)?.[1] || "+91 98765 43210";

    setItems([
      {
        id: String(Date.now()),
        day: Math.min(31, Math.max(1, dayNum)),
        time: timeSlot,
        customer: nameOnly,
        phone: phoneMatch,
        vehicle: vehicle.trim(),
        type: bookingType,
        pickup,
        drop,
        status: bookingStatus,
        bookedBy,
        source: source.trim(),
        note: note.trim(),
      },
      ...items,
    ]);
    setShowBookModal(false);
    setCustomer("");
    setVehicle("");
    setSource("");
    setNote("");
    setPickup(false);
    setDrop(false);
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
                view === "calendar"
                  ? "bg-white text-black shadow-2xs"
                  : "text-amber-950"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" /> Calendar View
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                view === "list"
                  ? "bg-white text-black shadow-2xs"
                  : "text-amber-950"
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
          {
            label: "Completed / Converted",
            val: completedCount,
            icon: CalendarCheck,
          },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="z9-card-shadow rounded-2xl border border-yellow-300 bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-950">
                  {k.label}
                </span>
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
          {
            id: "RJC" as const,
            label: `RJC (Mechanical) (${items.filter((i) => i.type === "RJC").length})`,
          },
          {
            id: "AJC" as const,
            label: `AJC (Accidental) (${items.filter((i) => i.type === "AJC").length})`,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTypeFilter(t.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              typeFilter === t.id
                ? "bg-white text-black shadow-2xs"
                : "text-amber-950"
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
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setPickupOnly((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
            pickupOnly
              ? "border-yellow-500 bg-yellow-400 text-black"
              : "border-yellow-300 bg-white text-black"
          }`}
        >
          <Truck className="h-3.5 w-3.5" /> Pickup Only
        </button>
      </div>

      {/* Calendar or List View */}
      {view === "calendar" ? (
        <div className="z9-card-shadow overflow-hidden rounded-2xl border border-yellow-300 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-yellow-200 px-5 py-3.5">
            <span className="text-base font-bold text-black">
              December 2026
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-950">
              <span>• Scheduled</span>
              <span>• Confirmed</span>
              <span>• In-Progress</span>
              <span>• Completed</span>
            </div>
          </div>
          <div className="grid grid-cols-7 border-b border-yellow-200 bg-yellow-50 text-center text-xs font-bold uppercase text-amber-950">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-yellow-200">
            <div className="min-h-[84px] bg-yellow-50/30 p-2 text-xs text-amber-950/50">
              29
            </div>
            <div className="min-h-[84px] bg-yellow-50/30 p-2 text-xs text-amber-950/50">
              30
            </div>
            {daysInDec.map((d) => {
              const dayBookings = filtered.filter((b) => b.day === d);
              return (
                <div key={d} className="min-h-[84px] p-1.5 sm:p-2">
                  <span
                    className={`text-xs font-bold ${
                      d === 13
                        ? "inline-flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-black"
                        : "text-black"
                    }`}
                  >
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
                        {b.time.split("-")[0].trim()} • {b.customer}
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
                  {a.vehicle} •{" "}
                  {a.pickup || a.drop
                    ? `Doorstep ${a.pickup ? "Pickup" : ""}${
                        a.pickup && a.drop ? " & " : ""
                      }${a.drop ? "Drop" : ""}`
                    : "Walk-in"}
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

      {/* BOOK CUSTOMER APPOINTMENT MODAL (Matching Reference Screenshots) */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-yellow-400 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-yellow-200 pb-3">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold text-black">
                  <CalendarCheck className="h-5 w-5 text-yellow-600" />
                  Book Customer Appointment
                </h3>
                <p className="text-xs text-amber-950">
                  Schedule vehicle service, inspections, and doorstep pickup &amp; drop.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBookModal(false)}
                className="rounded-lg border border-yellow-300 p-1.5 hover:bg-yellow-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleBook} className="mt-4 space-y-4">
              {/* Job Card Type */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-black">
                  <Wrench className="h-3.5 w-3.5 text-yellow-600" />
                  Job Card Type *
                </label>
                <div className="mt-2 flex flex-wrap gap-5">
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-black">
                    <input
                      type="radio"
                      name="bookingType"
                      checked={bookingType === "RJC"}
                      onChange={() => setBookingType("RJC")}
                      className="accent-yellow-500"
                    />
                    RJC (Mechanical Work)
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-black">
                    <input
                      type="radio"
                      name="bookingType"
                      checked={bookingType === "AJC"}
                      onChange={() => setBookingType("AJC")}
                      className="accent-yellow-500"
                    />
                    AJC (Accidental Work)
                  </label>
                </div>
              </div>

              {/* Select / Add Customer & Vehicle */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-black">
                    <User className="h-3.5 w-3.5 text-yellow-600" />
                    Select / Add Customer *
                  </label>
                  <SearchableAddSelect
                    value={customer}
                    options={customerOptions}
                    placeholder="Select Or Search Customer..."
                    addLabel="+ Add new customer"
                    onSelect={setCustomer}
                    onAdd={(val) =>
                      setCustomerOptions((prev) =>
                        prev.includes(val) ? prev : [val, ...prev]
                      )
                    }
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-black">
                    <Truck className="h-3.5 w-3.5 text-yellow-600" />
                    Select / Add Vehicle *
                  </label>
                  <SearchableAddSelect
                    value={vehicle}
                    options={vehicleOptions}
                    placeholder="Select Or Search Vehicle..."
                    addLabel="+ Add new vehicle"
                    onSelect={setVehicle}
                    onAdd={(val) =>
                      setVehicleOptions((prev) =>
                        prev.includes(val) ? prev : [val, ...prev]
                      )
                    }
                  />
                </div>
              </div>

              {/* Date, Time Slot, Status */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-black">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={dateStr}
                    onChange={(e) => setDateStr(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-black">
                    Time Slot *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-yellow-300 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-yellow-500"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-black">
                    Status
                  </label>
                  <select
                    value={bookingStatus}
                    onChange={(e) =>
                      setBookingStatus(e.target.value as BookingStatus)
                    }
                    className="mt-1.5 w-full rounded-xl border border-yellow-300 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-yellow-500"
                  >
                    {STATUS_FLOW.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Booked By & Source of Lead */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-black">
                    Booked By (CRM / Staff)
                  </label>
                  <select
                    value={bookedBy}
                    onChange={(e) => setBookedBy(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-yellow-300 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-yellow-500"
                  >
                    <option>Workshop Admin (You)</option>
                    <option>Vikram S.</option>
                    <option>Imran K.</option>
                    <option>Suresh P.</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-black">
                    Source of Lead (Optional)
                  </label>
                  <input
                    value={source}
                    onChange={(e) => setSource(clean(e.target.value))}
                    placeholder="e.g. Walk-in, Instagram, Justdial, Referral..."
                    className="mt-1.5 w-full rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500"
                  />
                </div>
              </div>

              {/* Appointment Slot Time Picker */}
              <div className="rounded-xl border border-yellow-300 bg-yellow-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-black">
                    <Clock className="h-3.5 w-3.5 text-yellow-600" />
                    Appointment Slot Time (Scroll or Pick 24-Hour Custom)
                  </span>
                  <button
                    type="button"
                    onClick={() => setCustomSlotMode((p) => !p)}
                    className="rounded-lg border border-yellow-300 bg-white px-2.5 py-1 text-xs font-semibold text-black hover:bg-yellow-100"
                  >
                    {customSlotMode ? "Preset Slots" : "+ Custom 24h Slot"}
                  </button>
                </div>

                <div className="mt-2.5 flex items-center gap-2 text-xs">
                  <span className="font-semibold text-amber-950">Duration:</span>
                  {(["30m", "45m", "1h", "2h"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        duration === d
                          ? "bg-yellow-400 text-black"
                          : "border border-yellow-200 bg-white text-black"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                {customSlotMode ? (
                  <input
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(clean(e.target.value))}
                    placeholder="e.g. 14:30 - 15:30"
                    className="mt-3 w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm outline-none focus:border-yellow-500"
                  />
                ) : (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          timeSlot === slot
                            ? "border-yellow-500 bg-yellow-400 font-bold text-black shadow-xs"
                            : "border-yellow-300 bg-white text-black hover:bg-yellow-100"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {slot}
                      </button>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs font-semibold text-amber-950">
                  Selected Slot: <strong className="text-black">{timeSlot}</strong> ({duration})
                </p>
              </div>

              {/* Customer Complaint / Note */}
              <div>
                <label className="block text-xs font-bold text-black">
                  Customer Complaint / Note (Optional)
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(clean(e.target.value))}
                  placeholder="e.g. Periodic maintenance, brake noise check, washing"
                  className="mt-1.5 w-full rounded-xl border border-yellow-300 px-3 py-2 text-sm outline-none focus:border-yellow-500"
                />
              </div>

              {/* Doorstep Pickup & Drop Service */}
              <div className="rounded-xl border border-yellow-300 bg-yellow-50/50 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-black">
                  <Send className="h-3.5 w-3.5 text-yellow-600" />
                  Doorstep Pickup &amp; Drop Service
                </p>
                <div className="mt-2.5 flex flex-wrap gap-6 text-xs font-semibold text-black">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pickup}
                      onChange={(e) => setPickup(e.target.checked)}
                      className="accent-yellow-500"
                    />
                    Vehicle Pickup Required
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={drop}
                      onChange={(e) => setDrop(e.target.checked)}
                      className="accent-yellow-500"
                    />
                    Vehicle Drop Required
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="rounded-xl border border-yellow-300 bg-white px-5 py-2.5 text-xs font-semibold text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-yellow-400 px-6 py-2.5 text-sm font-bold text-black shadow-[0_0_18px_rgba(245,197,24,0.45)] hover:bg-yellow-500"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
