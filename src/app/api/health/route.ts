import { NextResponse } from "next/server";

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const convexConfigured = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);

  return NextResponse.json({
    status: "ok",
    brand: "Z9 Automotive",
    databases: {
      supabase: supabaseConfigured ? "connected" : "awaiting_env",
      convex: convexConfigured ? "connected" : "awaiting_env",
    },
  });
}
