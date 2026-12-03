import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, leadSchema } from "@/lib/security";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";

    const rate = checkRateLimit(`lead:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before retrying." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form details", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    let storedInSupabase = false;

    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("trial_leads").insert({
        full_name: data.fullName,
        garage_name: data.garageName,
        phone: data.phone,
        email: data.email || null,
        workshop_type: data.workshopType,
        city: data.city,
      });

      if (!error) {
        storedInSupabase = true;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "7-Day Free Trial request received for Z9 Automotive!",
        storage: {
          supabase: storedInSupabase ? "persisted" : "ready_for_env",
          convex: process.env.NEXT_PUBLIC_CONVEX_URL
            ? "configured"
            : "ready_for_env",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 400 }
    );
  }
}
