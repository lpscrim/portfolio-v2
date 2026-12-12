import { budgets, projectTypes, timelines } from "../../data/contactOptions";

/**
 * Contact form handler. Emails each enquiry to you through Resend.
 *
 * Env vars (Vercel > Project > Settings > Environment Variables):
 *   RESEND_API_KEY      - Resend API key with send access
 *   CONTACT_FROM_EMAIL  - sender on a domain verified in Resend,
 *                         e.g. "Website <website@lewisscrimgeour.com>"
 *   CONTACT_TO_EMAIL    - where enquiries go (defaults to hello@lewisscrimgeour.com)
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = { value: string; max: number; required?: boolean };

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (clean(body["bot-field"])) {
    return Response.json({ ok: true });
  }

  const data = {
    name: clean(body.name),
    company: clean(body.company),
    email: clean(body.email),
    projectType: clean(body.projectType),
    budget: clean(body.budget),
    timeline: clean(body.timeline),
    website: clean(body.website),
    message: clean(body.message),
  };

  const fields: Record<keyof typeof data, Field> = {
    name: { value: data.name, max: 100, required: true },
    company: { value: data.company, max: 120 },
    email: { value: data.email, max: 200, required: true },
    projectType: { value: data.projectType, max: 60 },
    budget: { value: data.budget, max: 60 },
    timeline: { value: data.timeline, max: 60 },
    website: { value: data.website, max: 300 },
    message: { value: data.message, max: 5000, required: true },
  };

  for (const [key, field] of Object.entries(fields)) {
    if (field.required && !field.value) {
      return Response.json({ error: `Please fill in your ${key}.` }, { status: 400 });
    }
    if (field.value.length > field.max) {
      return Response.json({ error: `Your ${key} is too long.` }, { status: 400 });
    }
  }
  if (!EMAIL_RE.test(data.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (data.projectType && !(projectTypes as readonly string[]).includes(data.projectType)) {
    return Response.json({ error: "Please choose a project type from the list." }, { status: 400 });
  }
  if (data.budget && !(budgets as readonly string[]).includes(data.budget)) {
    return Response.json({ error: "Please choose a budget from the list." }, { status: 400 });
  }
  if (data.timeline && !(timelines as readonly string[]).includes(data.timeline)) {
    return Response.json({ error: "Please choose a timeline from the list." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "hello@lewisscrimgeour.com";
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not set.");
    return Response.json(
      { error: "The form isn't working right now. Please email hello@lewisscrimgeour.com." },
      { status: 500 }
    );
  }

  // Plain-text email, so nothing a visitor types is rendered as HTML.
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "-"}`,
    `Project type: ${data.projectType || "-"}`,
    `Budget: ${data.budget || "-"}`,
    `Timeline: ${data.timeline || "-"}`,
    `Current website: ${data.website || "-"}`,
    "",
    data.message,
  ].join("\n");

  const subjectBits = [data.projectType, data.company || data.name].filter(Boolean);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New enquiry: ${subjectBits.join(" · ")}`.slice(0, 150),
        text,
      }),
    });

    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      return Response.json(
        { error: "Sorry, your message couldn't be sent. Please email hello@lewisscrimgeour.com." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return Response.json(
      { error: "Sorry, your message couldn't be sent. Please email hello@lewisscrimgeour.com." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
