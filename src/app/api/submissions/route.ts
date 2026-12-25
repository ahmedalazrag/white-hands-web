import { NextRequest, NextResponse } from "next/server";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import type { SubmissionKind } from "@/types/institutional";

export const runtime = "nodejs";

const VALID_KINDS: ReadonlySet<SubmissionKind> = new Set([
  "volunteer",
  "contact",
  "partnership",
  "feedback",
]);

// Simple in-memory IP rate limiter (max 6 requests per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to keep map small
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) ipHits.delete(key);
      else ipHits.set(key, recent);
    }
  }

  const hits = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (hits.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function stripHtml(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function escapeHtmlForTelegram(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function makeReferenceId(kind: SubmissionKind): string {
  const prefix =
    kind === "volunteer"
      ? "WH-VOL"
      : kind === "partnership"
        ? "WH-PRT"
        : kind === "feedback"
          ? "WH-CFM"
          : "WH-MSG";
  const suffix = Math.floor(100000 + Math.random() * 900000).toString();
  return `${prefix}-${suffix}`;
}

const KIND_LABELS_AR: Record<SubmissionKind, string> = {
  volunteer: "طلب تطوع ميداني جديد",
  contact: "رسالة تواصل عامة جديدة",
  partnership: "طلب شراكة مؤسسية جديد",
  feedback: "ملاحظة / بلاغ عبر آلية المساءلة (CFM)",
};

async function notifyTelegram(
  kind: SubmissionKind,
  referenceId: string,
  payload: Record<string, string>
): Promise<void> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return;

  const lines: string[] = [
    `<b>جمعية أيادي بيضاء الخيرية — إشعار رسمي</b>`,
    `<b>النوع:</b> ${escapeHtmlForTelegram(KIND_LABELS_AR[kind])}`,
    `<b>الرقم المرجعي:</b> <code>${escapeHtmlForTelegram(referenceId)}</code>`,
    `<b>الاسم:</b> ${escapeHtmlForTelegram(payload.fullName)}`,
    `<b>الهاتف:</b> <code>${escapeHtmlForTelegram(payload.phone)}</code>`,
  ];

  if (payload.email) {
    lines.push(`<b>البريد الإلكتروني:</b> ${escapeHtmlForTelegram(payload.email)}`);
  }
  if (payload.organization) {
    lines.push(`<b>الجهة / المنظمة:</b> ${escapeHtmlForTelegram(payload.organization)}`);
  }
  if (payload.locality) {
    lines.push(`<b>المحلية / المنطقة:</b> ${escapeHtmlForTelegram(payload.locality)}`);
  }
  if (payload.track) {
    lines.push(`<b>المسار التطوعي:</b> ${escapeHtmlForTelegram(payload.track)}`);
  }
  if (payload.topic) {
    lines.push(`<b>الموضوع:</b> ${escapeHtmlForTelegram(payload.topic)}`);
  }
  lines.push(
    `\n<b>التفاصيل:</b>\n${escapeHtmlForTelegram(payload.message.slice(0, 1200))}`
  );

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });
  } catch {
    // Non-blocking: never fail the visitor's submission if Telegram is unreachable.
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "تم تجاوز الحد المسموح للطلبات مؤقتاً. يرجى المحاولة مجدداً بعد بضع دقائق.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "صيغة البيانات غير صالحة." },
        { status: 400 }
      );
    }

    const rawKind = stripHtml(body.type ?? body.kind, 32) as SubmissionKind;
    const kind: SubmissionKind = VALID_KINDS.has(rawKind) ? rawKind : "contact";
    const referenceId = makeReferenceId(kind);

    // Silent honeypot check: bots filling `website_url` receive a silent 200 OK
    const honeypot = stripHtml(body.website_url, 200);
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true, referenceId });
    }

    const fullName = stripHtml(body.fullName ?? body.name, 120);
    const phone = stripHtml(body.phone, 40);
    const email = stripHtml(body.email, 160);
    const organization = stripHtml(body.organization, 160);
    const locality = stripHtml(body.locality ?? body.location, 120);
    const track = stripHtml(body.track, 120);
    const topic = stripHtml(body.topic, 160);
    const message = stripHtml(body.message ?? body.notes, 3000);
    const locale = body.locale === "en" ? "en" : "ar";

    if (fullName.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "يرجى إدخال الاسم الكامل بشكل صحيح."
              : "Please enter a valid full name.",
        },
        { status: 400 }
      );
    }

    if (phone.length < 6) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "يرجى إدخال رقم هاتف أو واتساب صحيح."
              : "Please enter a valid phone or WhatsApp number.",
        },
        { status: 400 }
      );
    }

    if (message.length < 3) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "يرجى كتابة تفاصيل الرسالة أو الطلب."
              : "Please provide message details.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            locale === "ar"
              ? "صيغة البريد الإلكتروني غير صحيحة."
              : "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const sanitizedPayload: Record<string, string> = {
      referenceId,
      fullName,
      phone,
      message,
      locale,
      ...(email ? { email } : {}),
      ...(organization ? { organization } : {}),
      ...(locality ? { locality } : {}),
      ...(track ? { track } : {}),
      ...(topic ? { topic } : {}),
    };

    // Save to Supabase `submissions` table when configured
    const supabase = createPublicSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("submissions").insert({
        kind,
        status: "new",
        payload: sanitizedPayload,
        admin_notes: "",
      });

      if (error) {
        console.error("[api/submissions] Supabase insert error:", error.message);
        return NextResponse.json(
          {
            ok: false,
            error:
              locale === "ar"
                ? "حدث خطأ أثناء حفظ الطلب. يرجى المحاولة مجدداً."
                : "Could not save your submission right now. Please try again.",
          },
          { status: 500 }
        );
      }
    }

    // Fire Telegram notification (non-blocking with 5s timeout)
    await notifyTelegram(kind, referenceId, sanitizedPayload);

    return NextResponse.json({ ok: true, referenceId }, { status: 201 });
  } catch (err) {
    console.error("[api/submissions] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "حدث خطأ غير متوقع أثناء معالجة الطلب." },
      { status: 500 }
    );
  }
}
