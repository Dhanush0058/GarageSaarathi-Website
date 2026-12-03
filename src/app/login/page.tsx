"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { Z9Logo } from "@/components/Z9Logo";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatus(
        "Supabase keys are not configured in .env yet. Opening Z9 Platform in preview mode..."
      );
      setTimeout(() => router.push("/platform"), 1100);
      return;
    }

    const { error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setLoading(false);
    if (error) {
      setStatus(error.message);
      return;
    }

    router.push("/platform");
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gradient-to-b from-white via-yellow-50 to-white px-4 py-12">
      <div className="z9-hero-shadow mx-auto w-full max-w-md rounded-3xl border-2 border-yellow-400 bg-white p-7 sm:p-9">
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <Z9Logo size="md" variant="on-white" />
          </Link>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-yellow-400 bg-yellow-100 px-3.5 py-1 text-xs font-extrabold text-black">
            <ShieldCheck className="h-3.5 w-3.5 text-yellow-700" />
            Protected by Supabase Auth &amp; RLS
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-black">
            {mode === "login"
              ? "Sign in to Z9 Platform"
              : "Create Workshop Account"}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
            Access your digital job cards, GST billing, and live workshop bays.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl border border-yellow-300 bg-yellow-50 p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`rounded-lg py-2 text-xs font-extrabold transition ${
              mode === "login"
                ? "bg-yellow-400 text-black shadow-2xs"
                : "text-amber-950 hover:text-black"
            }`}
          >
            Workshop Login
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`rounded-lg py-2 text-xs font-extrabold transition ${
              mode === "signup"
                ? "bg-yellow-400 text-black shadow-2xs"
                : "text-amber-950 hover:text-black"
            }`}
          >
            New Registration
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Work Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-yellow-600" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@z9automotive.com"
                className="w-full rounded-xl border border-yellow-300 bg-white py-2.5 pl-10 pr-3.5 text-sm font-medium text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-black">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-yellow-600" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-yellow-300 bg-white py-2.5 pl-10 pr-3.5 text-sm font-medium text-black outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200"
              />
            </div>
          </div>

          {status && (
            <div className="rounded-xl border border-yellow-400 bg-yellow-100 px-3.5 py-2.5 text-xs font-bold text-black">
              {status}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-extrabold text-black shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-yellow-500 hover:shadow-md disabled:opacity-60"
          >
            {loading
              ? "Authenticating..."
              : mode === "login"
                ? "Sign In to Platform"
                : "Create Account"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-yellow-200 pt-4 text-center">
          <Link
            href="/platform"
            className="text-xs font-extrabold text-yellow-700 underline transition hover:text-black"
          >
            Preview Z9 Automotive Platform Console →
          </Link>
        </div>
      </div>
    </div>
  );
}
