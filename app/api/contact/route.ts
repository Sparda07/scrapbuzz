// Receives the contact form and emails it to Scrap-Buzz through Resend (https://resend.com).
// Set these in Cloudflare (Workers & Pages > scrap-buzz > Settings > Variables and Secrets):
//   RESEND_API_KEY  the API key from Resend (required to send)
//   CONTACT_TO      where enquiries go (default: info@scrap-buzz.com)
//   CONTACT_FROM    the sender, on a domain verified in Resend (default: Resend's test sender)
// Without RESEND_API_KEY the form answers 503 and the page offers to send the same details by email instead.
import { EMAIL } from "@/lib/contact";

const NEEDS = ["Website", "CRM system", "Company app", "AI chat bot", "Social marketing", "Not sure yet"];
const STARTS = ["As soon as possible", "In 1 to 3 months", "Just exploring"];

// A light guard against repeat posts from one address while this instance is warm.
const recent = new Map<string, number>();

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // a field people never see; bots fill it in
  if (clean(body.company_site, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const business = clean(body.business, 160);
  const message = clean(body.message, 4000);
  const start = STARTS.includes(clean(body.start, 40)) ? clean(body.start, 40) : "";
  const needs = Array.isArray(body.needs) ? body.needs.filter((n): n is string => typeof n === "string" && NEEDS.includes(n)) : [];

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please add an email address we can reply to.";
  if (Object.keys(errors).length) return Response.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const last = recent.get(ip);
  if (last && now - last < 20_000) return Response.json({ ok: false, error: "too_fast" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone or WhatsApp", phone || "Not given"],
    ["Business", business || "Not given"],
    ["Needs", needs.length ? needs.join(", ") : "Not given"],
    ["When", start || "Not given"],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message || "No message"}`;
  const html = `<h2>New enquiry from the website</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p><b>Message</b></p><p>${escapeHtml(message || "No message").replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Scrap-Buzz website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || EMAIL],
      reply_to: email,
      subject: `New enquiry: ${name}${business ? `, ${business}` : ""}`,
      text,
      html,
    }),
  });

  if (!res.ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  recent.set(ip, now);
  return Response.json({ ok: true });
}
