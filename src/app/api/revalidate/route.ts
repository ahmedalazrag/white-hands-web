import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, error: "Supabase environment variables are not configured." },
        { status: 503 }
      );
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized — active admin session required." },
        { status: 401 }
      );
    }

    // Revalidate entire layout and optional targeted paths
    revalidatePath("/", "layout");

    const body = (await request.json().catch(() => null)) as {
      paths?: string[];
    } | null;

    if (Array.isArray(body?.paths)) {
      for (const p of body.paths) {
        if (typeof p === "string" && p.startsWith("/")) {
          revalidatePath(p);
        }
      }
    }

    return NextResponse.json({
      ok: true,
      revalidatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[api/revalidate] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to revalidate cache." },
      { status: 500 }
    );
  }
}
