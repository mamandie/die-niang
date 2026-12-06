"use server"

import { Resend } from "resend"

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

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL_TO
  if (!apiKey || !to) {
    return { ok: false, error: "not_configured" }
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    if (error) {
      console.log("[v0] Resend error:", error)
      return { ok: false, error: "send_failed" }
    }
    return { ok: true }
  } catch (err) {
    console.log("[v0] Contact action error:", err)
    return { ok: false, error: "send_failed" }
  }
}
