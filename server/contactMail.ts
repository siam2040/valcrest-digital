import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

export interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  services?: string[];
  timeline?: string;
  message?: string;
  lang?: string;
}

function loadLocalEnv() {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) return;
  try {
    const envPath = path.resolve(process.cwd(), ".env");
    if (!fs.existsSync(envPath)) return;
    const raw = fs.readFileSync(envPath, "utf-8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  } catch {
    /* ignore env read errors */
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(payload: ContactPayload): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  loadLocalEnv();

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim();
  const company = String(payload.company ?? "").trim();
  const timeline = String(payload.timeline ?? "").trim();
  const message = String(payload.message ?? "").trim();
  const services = Array.isArray(payload.services) ? payload.services.map((s) => String(s).trim()).filter(Boolean) : [];
  const lang = payload.lang === "bn" ? "Bangla (বাংলা)" : "English";

  if (!name || !email || !message) {
    return { ok: false, status: 400, error: "Name, email, and project message are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }

  const host = process.env.SMTP_HOST || "mail.cyberpersons.com";
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || "Valcrest Digital <hello@valcrestdigital.com>";
  const to = process.env.SMTP_TO || "hello@valcrestdigital.com";

  if (!user || !pass) {
    return { ok: false, status: 500, error: "SMTP credentials are not configured on the server." };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
  });

  const serviceList = services.length > 0 ? services.join(", ") : "—";
  const textBody = [
    "New Project Inquiry — Valcrest Digital",
    "=======================================",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "—"}`,
    `Services: ${serviceList}`,
    `Timeline: ${timeline || "—"}`,
    `Language: ${lang}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; background: #faf8f3; color: #0a1220; border: 1px solid #e7e2d6; border-radius: 12px;">
      <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #e8704a; font-weight: 600;">New Project Inquiry</p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #050a13;">${escapeHtml(name)}${company ? ` · ${escapeHtml(company)}` : ""}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6; color: #5b6270; width: 130px;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6;"><a href="mailto:${escapeHtml(email)}" style="color: #0a1220;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6; color: #5b6270;">Company</td><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6;">${escapeHtml(company || "—")}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6; color: #5b6270;">Services</td><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6;">${escapeHtml(serviceList)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6; color: #5b6270;">Timeline</td><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6;">${escapeHtml(timeline || "—")}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6; color: #5b6270;">Site Language</td><td style="padding: 8px 0; border-bottom: 1px solid #e7e2d6;">${escapeHtml(lang)}</td></tr>
      </table>
      <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #5b6270;">Project Brief</p>
      <div style="padding: 14px 16px; background: #ffffff; border: 1px solid #e7e2d6; border-radius: 8px; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to,
      replyTo: `${name} <${email}>`,
      subject: `New Project Brief — ${name}${company ? ` (${company})` : ""}`,
      text: textBody,
      html: htmlBody,
    });
    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to send email";
    console.error("[contact-mail] SMTP error:", msg);
    return { ok: false, status: 500, error: "Could not deliver email right now. Please reach out on WhatsApp or phone." };
  }
}
