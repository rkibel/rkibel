import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 16_000;
const fieldLimits = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5_000,
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function parseContactPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return null;
  }

  const { name, email, subject = "", message, website = "" } = payload;
  const fields = { name, email, subject, message, website };

  if (Object.values(fields).some((value) => typeof value !== "string")) {
    return null;
  }

  const contact = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (
    !contact.name ||
    !contact.email ||
    !contact.message ||
    contact.name.length > fieldLimits.name ||
    contact.email.length > fieldLimits.email ||
    contact.subject.length > fieldLimits.subject ||
    contact.message.length > fieldLimits.message ||
    !emailPattern.test(contact.email) ||
    /[\r\n]/.test(contact.subject)
  ) {
    return null;
  }

  return { contact, isBot: website.trim().length > 0 };
}

export async function POST(request) {
  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) {
    return jsonResponse({ error: "Cross-origin submissions are not allowed." }, 403);
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse({ error: "Content-Type must be application/json." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return jsonResponse({ error: "Message is too large." }, 413);
  }

  let payload;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_REQUEST_BYTES) {
      return jsonResponse({ error: "Message is too large." }, 413);
    }
    payload = JSON.parse(body);
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  const parsed = parseContactPayload(payload);
  if (!parsed) {
    return jsonResponse({ error: "Invalid contact form submission." }, 400);
  }

  // Silently accept honeypot submissions so simple bots do not learn how to bypass it.
  if (parsed.isBot) {
    return jsonResponse({ message: "Message accepted." });
  }

  try {
    const { name, email, subject, message } = parsed.contact;
    const mailUser = process.env.EMAIL;
    const mailPassword = process.env.PASSWORD;

    if (!mailUser || !mailPassword) {
      console.error("Missing EMAIL or PASSWORD environment variable.");
      return jsonResponse({ error: "Email service is not configured." }, 500);
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
      auth: {
        user: mailUser,
        pass: mailPassword,
      },
    });

    await transporter.sendMail({
      from: `"Ron Kibel Portfolio" <${mailUser}>`,
      replyTo: email,
      to: mailUser,
      subject: subject
        ? `Portfolio Contact Submission: ${subject}`
        : "Portfolio Contact Submission",
      text: `Name: ${name}\n\nEmail: ${email}\n\nMessage: ${message}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    return jsonResponse({ message: "Message accepted." });
  } catch (error) {
    console.error("Error sending email:", error);
    return jsonResponse({ error: "Failed to send email." }, 500);
  }
}
