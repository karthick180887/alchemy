// Receives enquiry form submissions.
//
// Delivery: set ENQUIRY_WEBHOOK_URL to any endpoint that accepts a JSON POST
// (Zapier/Make/n8n webhook, Google Apps Script, Slack incoming webhook, your CRM).
// Without it, submissions are only logged to the server console in development,
// and rejected in production so leads are never silently dropped.

const MAX = { short: 200, message: 5000 };

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success.
  if (clean(data.website, MAX.short)) return Response.json({ ok: true });

  const enquiry = {
    name: clean(data.name, MAX.short),
    email: clean(data.email, MAX.short),
    phone: clean(data.phone, MAX.short),
    company: clean(data.company, MAX.short),
    jobTitle: clean(data.jobTitle, MAX.short),
    interest: clean(data.interest, MAX.short),
    participants: clean(data.teamSize, MAX.short),
    deliveryMode: clean(data.deliveryMode, MAX.short),
    message: clean(data.message, MAX.message),
    page: clean(data.page, MAX.short),
    receivedAt: new Date().toISOString(),
  };

  if (!enquiry.name) return Response.json({ error: "Please enter your name." }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email))
    return Response.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (!enquiry.company)
    return Response.json({ error: "Please enter your company name." }, { status: 422 });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry] (no ENQUIRY_WEBHOOK_URL set; not delivered)", enquiry);
      return Response.json({ ok: true });
    }
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not configured; enquiry rejected");
    return Response.json(
      { error: "Our form is temporarily unavailable. Please contact us directly." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return Response.json({ error: "We couldn't send your enquiry. Please try again." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
