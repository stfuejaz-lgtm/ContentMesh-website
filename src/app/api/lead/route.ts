import { NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  type?: "contact" | "newsletter" | "lead";
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  source?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { type = "lead", email } = body;

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 422 }
    );
  }

  // In production, forward the lead to your CRM / email service / webhook.
  // Example: const url = process.env.LEAD_WEBHOOK_URL; await fetch(url, {...})
  const lead = {
    type,
    receivedAt: new Date().toISOString(),
    ...body,
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch {
      // Don't fail the user-facing request if the webhook is unavailable.
      console.error("Lead webhook failed");
    }
  } else {
    // No webhook configured — log so the lead is at least captured in runtime logs.
    console.info("New lead captured:", lead);
  }

  return NextResponse.json({ ok: true });
}
