"use server"

import { Resend } from "resend"
import { profile } from "@/lib/content"

interface ContactResult {
  ok: boolean
  error?: string
}

export async function sendContactMessage(_prev: ContactResult | null, formData: FormData): Promise<ContactResult> {
  const name = String(formData.get("name") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const message = String(formData.get("message") || "").trim()

  // Honeypot: bots fill hidden fields
  if (String(formData.get("company") || "").trim() !== "") {
    return { ok: true }
  }

  if (!name || !email || !message) {
    return { ok: false, error: "missing_fields" }
  }
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailValid) {
    return { ok: false, error: "invalid_email" }
  }
  if (message.length > 5000 || name.length > 200) {
    return { ok: false, error: "too_long" }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const to = process.env.CONTACT_EMAIL_TO?.trim() || profile.email
  const from = process.env.CONTACT_EMAIL_FROM?.trim() || "Portfolio Dié Niang <onboarding@resend.dev>"
  if (!apiKey) {
    return { ok: false, error: "not_configured" }
  }

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Nouveau message du portfolio — ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    })
    if (error || !data?.id) {
      console.error("Contact email delivery failed:", error?.name || "missing_email_id")
      return { ok: false, error: "send_failed" }
    }
    return { ok: true }
  } catch {
    console.error("Contact email delivery failed: request_error")
    return { ok: false, error: "send_failed" }
  }
}
