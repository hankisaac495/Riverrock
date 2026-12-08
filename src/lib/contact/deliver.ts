import "server-only";
import { createHmac } from "node:crypto";
import { ENGAGEMENT_TYPES, OTHER, type ContactFields } from "./schema";

/**
 * Sends a consultation request on to the team: an email (via Brevo's
 * transactional email API)
 * and, if set, a JSON POST to a CRM webhook. Both run at once; the request
 * counts as delivered if at least one destination accepted it.
 *
 * Destinations come from env vars (see .env.example):
 *   CONTACT_NOTIFY_EMAIL, CONTACT_FROM_EMAIL, EMAIL_API_KEY   → email (Brevo)
 *   CRM_WEBHOOK_URL, CRM_WEBHOOK_SECRET (optional HMAC)        → CRM
 * CONTACT_NOTIFY_EMAIL and CONTACT_FROM_EMAIL have defaults below.
 * TODO(client): CRM (or none).
 *
 * Never logs the person's details: only which destinations failed and why.
 */

const TIMEOUT_MS = 8000;

/** Where consultation requests go unless CONTACT_NOTIFY_EMAIL says otherwise. */
const DEFAULT_NOTIFY_EMAIL = "hank@riverrockcreative.com";
/** Sender unless CONTACT_FROM_EMAIL says otherwise; must be verified in Brevo. */
const DEFAULT_FROM_EMAIL = "info@riverrockcreative.com";

type Destination = { name: "email" | "crm"; send: () => Promise<void> };

export class ContactNotConfiguredError extends Error {
  constructor() {
    super("No contact destination is configured (EMAIL_API_KEY, or CRM_WEBHOOK_URL).");
  }
}

export async function deliverContactRequest(fields: ContactFields): Promise<void> {
  const destinations = configuredDestinations(fields);

  if (destinations.length === 0) {
    // Locally, a missing setup shouldn't block testing the form.
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] no destination configured; request accepted but not sent", summary(fields));
      return;
    }
    throw new ContactNotConfiguredError();
  }

  const results = await Promise.allSettled(destinations.map((d) => d.send()));
  const failed = results.flatMap((r, i) => (r.status === "rejected" ? [`${destinations[i].name}: ${reason(r.reason)}`] : []));

  if (failed.length) console.error("[contact] destination failed", failed);
  if (failed.length === destinations.length) throw new Error("All contact destinations failed");
  console.info("[contact] request delivered", { ...summary(fields), to: destinations.length - failed.length });
}

function configuredDestinations(fields: ContactFields): Destination[] {
  const list: Destination[] = [];
  const to = process.env.CONTACT_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const { EMAIL_API_KEY: key, CRM_WEBHOOK_URL: crm } = process.env;
  if (to && from && key) list.push({ name: "email", send: () => sendEmail(fields, { to, from, key }) });
  if (crm) list.push({ name: "crm", send: () => postToCrm(fields, crm, process.env.CRM_WEBHOOK_SECRET) });
  return list;
}

// ---------- Email (Brevo) ----------

/**
 * Brevo's HTTP API (not an SMTP connection, which serverless functions handle
 * poorly). EMAIL_API_KEY is a Brevo API v3 key ("xkeysib-…"), not the SMTP key.
 * CONTACT_FROM_EMAIL must be a sender or domain verified in Brevo.
 */
async function sendEmail(f: ContactFields, cfg: { to: string; from: string; key: string }) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": cfg.key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "River Rock website", email: cfg.from },
      to: cfg.to.split(",").map((email) => ({ email: email.trim() })).filter((r) => r.email),
      replyTo: { email: f.email, name: oneLine(f.name) },
      subject: `New enquiry from ${oneLine(f.name)}${f.organization ? `, ${oneLine(f.organization)}` : ""}`,
      textContent: emailText(f),
      htmlContent: emailHtml(f),
      tags: ["website-contact"],
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) {
    // Brevo's reason ("Key not found", "unrecognised IP address", an unverified
    // sender…). It describes the account setup, not the person writing in.
    const detail = (await res.text().catch(() => "")).slice(0, 300);
    throw new Error(`email provider responded ${res.status} ${detail}`.trim());
  }
}

function rows(f: ContactFields): [string, string][] {
  return [
    ["Name", f.name],
    ["Email", f.email],
    ["Organization", f.organization || "—"],
    ["Services", withOther(f.services, f.servicesOther) || "—"],
    [
      "Looking for",
      withOther(
        f.engagement.map((e) => ENGAGEMENT_TYPES.find((t) => t.value === e)?.label ?? e),
        f.engagementOther,
      ) || "—",
    ],
  ];
}

function emailText(f: ContactFields) {
  return `${rows(f).map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${f.message}\n\nReply to this email to answer ${f.name} directly.`;
}

function emailHtml(f: ContactFields) {
  const table = rows(f)
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 16px 4px 0">${k}</th><td>${esc(v)}</td></tr>`)
    .join("");
  return `<table style="font:15px/1.5 sans-serif">${table}</table><p style="font:15px/1.6 sans-serif;white-space:pre-wrap">${esc(f.message)}</p><p style="font:13px sans-serif;color:#555">Reply to this email to answer ${esc(f.name)} directly.</p>`;
}

// ---------- CRM webhook ----------

async function postToCrm(f: ContactFields, url: string, secret?: string) {
  const body = JSON.stringify({ type: "consultation_request", submittedAt: new Date().toISOString(), source: "website", ...f });
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  // Lets the receiver check the request came from this site.
  if (secret) headers["X-RiverRock-Signature"] = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  const res = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`CRM webhook responded ${res.status}`);
}

// ---------- helpers ----------

/** Joins ticked choices, swapping the "Other" tick for what the person typed. */
const withOther = (picked: string[], other: string) =>
  picked.map((p) => (p === OTHER ? `Other: ${other}` : p)).join(", ");

const summary = (f: ContactFields) => ({ services: f.services.length, engagement: f.engagement.join(",") || null });
const reason = (e: unknown) => (e instanceof Error ? e.message : String(e));
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
