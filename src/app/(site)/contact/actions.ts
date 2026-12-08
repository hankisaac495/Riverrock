"use server";

import { headers } from "next/headers";
import { deliverContactRequest } from "@/lib/contact/deliver";
import { isRateLimited } from "@/lib/contact/rateLimit";
import {
  ENGAGEMENT_TYPES,
  HONEYPOT_FIELD,
  OTHER,
  STARTED_FIELD,
  type ContactFields,
  type ContactState,
} from "@/lib/contact/schema";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 3000; // faster than a person can fill the form = a bot

const SUCCESS: ContactState = {
  status: "success",
  message: "Thanks. Your note is with us, and a real person will reply soon.",
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const str = (key: string) => String(formData.get(key) ?? "").trim();

  const values: ContactFields = {
    name: str("name").slice(0, 200),
    email: str("email").slice(0, 320),
    organization: str("organization").slice(0, 200),
    services: formData.getAll("services").map(String).slice(0, 20),
    servicesOther: str("servicesOther").slice(0, 200),
    // Unknown values are dropped rather than reported: they only come from tampering.
    engagement: formData
      .getAll("engagement")
      .map(String)
      .filter((e) => e === OTHER || ENGAGEMENT_TYPES.some((t) => t.value === e)),
    engagementOther: str("engagementOther").slice(0, 200),
    message: str("message").slice(0, 5000),
  };

  // Spam traps: a filled honeypot or an instant submit get a quiet "success".
  const started = Number(str(STARTED_FIELD));
  const now = Date.now();
  if (str(HONEYPOT_FIELD) || (started && now - started < MIN_FILL_MS)) return SUCCESS;

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await isRateLimited(ip, now)) {
    return {
      status: "error",
      message: "That's a lot of messages in a short time. Please wait a few minutes and try again.",
      values,
    };
  }

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Please tell us your name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter an email address we can reply to.";
  if (!values.message) errors.message = "Tell us a little about what you need.";
  if (values.services.includes(OTHER) && !values.servicesOther) {
    errors.servicesOther = "Tell us which other service you have in mind.";
  }
  if (values.engagement.includes(OTHER) && !values.engagementOther) {
    errors.engagementOther = "Tell us what else you're looking for.";
  }
  if (Object.keys(errors).length) {
    return { status: "error", message: "A couple of things need a look before you send.", errors, values };
  }

  try {
    await deliverContactRequest(values);
  } catch (err) {
    console.error("[contact] delivery failed", err);
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again, or email us directly.",
      values,
    };
  }

  return { ...SUCCESS, engagement: values.engagement.join(",") || undefined };
}
