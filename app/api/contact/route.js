import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact-schema";

const INBOX = "info.spectratechsolution@gmail.com";

// The sales agent (n8n workflow "11 Website enquiries") finds these emails by
// SUBJECT and reads the "Name:", "Company:", "Email:", "Phone/WhatsApp:",
// "Page:" and "Message:" lines of the text part. Change them only together with it.
const SUBJECT = "New Contact Form Submission from";
const SPAM_SUBJECT = "Possible spam on the website form from";

// Per server instance, so this slows a flood down but is not a hard limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function tooMany(ip) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times.at(-1) > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function looksLikeSpam(data, elapsed) {
  const { name, company, material, city, message } = data;
  const links = message.match(/https?:\/\/|www\.|\[url/gi)?.length ?? 0;
  return (
    Boolean(data.website) ||
    !(Number(elapsed) >= 2000) || // filled in faster than a person can
    links > 2 ||
    /https?:\/\/|www\./i.test(
      `${name} ${company ?? ""} ${material ?? ""} ${city ?? ""}`,
    )
  );
}

const oneLine = (value) => (value ?? "").replace(/\s+/g, " ").trim();

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function buildMail(data, spam) {
  const name = oneLine(data.name);
  const fields = [
    ["Name", name],
    ["Company", oneLine(data.company) || "N/A"],
    ["Email", oneLine(data.email)],
    ["Phone/WhatsApp", oneLine(data.phone)],
    ["Page", data.page || "N/A"],
  ];
  // Part of the message, so the agent passes them on without a change in workflow 11.
  const message = [
    data.message,
    [
      data.material && `Material to test: ${oneLine(data.material)}`,
      data.city && `City: ${oneLine(data.city)}`,
    ]
      .filter(Boolean)
      .join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");
  return {
    from: process.env.SMTP_USER,
    to: INBOX,
    replyTo: data.email,
    subject: `${spam ? SPAM_SUBJECT : SUBJECT} ${name}`,
    text: `${fields.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}\n`,
    html: `<h3>${spam ? "Possible spam, not sent to the sales agent" : "New Contact Form Submission"}</h3>
${fields.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join("\n")}
<br/>
<p><strong>Message:</strong></p>
<p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
  };
}

async function send(mail) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  try {
    await transporter.sendMail(mail);
  } catch (error) {
    if (error.code === "EAUTH") throw error;
    await transporter.sendMail(mail);
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form fields." },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many messages." }, { status: 429 });
  }

  const mail = buildMail(parsed.data, looksLikeSpam(parsed.data, body.elapsed));

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    if (process.env.NODE_ENV !== "production") {
      console.log("SMTP is not configured, email not sent:", mail);
      return NextResponse.json({ message: "Simulated in development" });
    }
    // Never tell a visitor "sent" when nothing was sent.
    console.error("Contact form: SMTP_USER / SMTP_PASS are not configured.");
    return NextResponse.json({ error: "Email is not set up." }, { status: 503 });
  }

  try {
    await send(mail);
    return NextResponse.json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact form email failed:", error.code, error.message);
    return NextResponse.json({ error: "Failed to send." }, { status: 502 });
  }
}
