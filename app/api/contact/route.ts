import { NextResponse } from "next/server";
import { projectNeeds } from "../../lib/site-data";

/**
 * Receives the contact form and appends it to a Google Sheet through a Google Apps Script web app.
 * Setup: see scripts/google-sheets-contact.gs. Needs two environment variables:
 *   GOOGLE_SHEETS_WEBHOOK_URL  the Apps Script web app URL (ends in /exec)
 *   GOOGLE_SHEETS_SECRET       any long random string, the same value as SECRET in the script
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_SECRET;
  if (!url || !secret) {
    console.error("Contact form: GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_SECRET is not set.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots don't retry.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const company = clip(body.company, 160);
  const message = clip(body.message, 5000);
  const needs = Array.isArray(body.needs) ? body.needs.filter((n): n is string => projectNeeds.includes(n as string)) : [];

  if (!name || !EMAIL.test(email) || message.length < 20) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        submittedAt: new Date().toISOString(),
        name,
        email,
        company,
        needs: needs.join(", "),
        message,
        page: req.headers.get("referer") ?? "",
        userAgent: clip(req.headers.get("user-agent"), 300),
      }),
      redirect: "follow",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !data?.ok) throw new Error(`Apps Script responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form: could not save to Google Sheets.", err);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
