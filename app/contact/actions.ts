"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { site } from "@/lib/site";

export type ContactState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "fallback"; message: string; mailto: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string>;
      values?: Record<string, string>;
    };

const MAX_PER_WINDOW = 4;
const WINDOW_MS = 10 * 60 * 1000;

/**
 * Best-effort in-memory rate limit. It resets on deploy and is not shared
 * between server instances, so it slows down casual abuse rather than acting
 * as a hard quota. The honeypot and length limits do the rest.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "That name is too long."),
  email: z
    .string()
    .trim()
    .min(5, "Please enter your email address.")
    .max(200, "That email address is too long.")
    .refine((value) => emailPattern.test(value), {
      message: "Enter a valid email address.",
    }),
  phone: z.string().trim().max(40, "That phone number is too long.").optional(),
  company: z.string().trim().max(160, "That is too long.").optional(),
  service: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (10 characters minimum).")
    .max(4000, "Please keep the message under 4,000 characters."),
  consent: z.literal("on", {
    message: "Please confirm we can reply to your enquiry.",
  }),
  website: z.string().max(0).optional(),
});

const fieldOrder = ["name", "email", "phone", "company", "service", "message", "consent"];

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    service: formData.get("service"),
    message: formData.get("message"),
    consent: formData.get("consent"),
    website: formData.get("website"),
  };

  const values: Record<string, string> = {};
  for (const key of fieldOrder) {
    const value = raw[key as keyof typeof raw];
    if (typeof value === "string") values[key] = value;
  }

  // Honeypot: a real person never fills a hidden field.
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return {
      status: "success",
      message: "Thanks — your message has been received.",
    };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return {
      status: "error",
      message:
        "Too many messages sent from this connection. Please try again in a few minutes, or email us directly.",
      values,
    };
  }

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }

    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
      values,
    };
  }

  const data = parsed.data;
  const phone = data.phone?.trim() ?? "";
  const company = data.company?.trim() ?? "";
  const service = data.service?.trim() ?? "Not specified";

  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${phone || "—"}`,
    `Business: ${company || "—"}`,
    `Service: ${service}`,
    "",
    data.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "SahajBooks Website <onboarding@resend.dev>";

  if (!apiKey) {
    // No mail provider configured: hand the visitor a pre-filled draft so the
    // enquiry still reaches us instead of failing silently.
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry — ${service}`,
    )}&body=${encodeURIComponent(lines)}`;

    return {
      status: "fallback",
      message:
        "Our message relay is not configured on this deployment yet. Send the same details with one click below and we will reply within one working day.",
      mailto,
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Website enquiry — ${service}`,
        text: lines,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Resend responded ${response.status}`);
    }
  } catch {
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry — ${service}`,
    )}&body=${encodeURIComponent(lines)}`;

    return {
      status: "fallback",
      message:
        "We could not send that automatically. Use the button below to send the same details by email — we reply within one working day.",
      mailto,
    };
  }

  return {
    status: "success",
    message:
      "Thanks — your message is with us. A qualified accountant will reply within one working day.",
  };
}
