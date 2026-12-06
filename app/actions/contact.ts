"use server"

import { Resend } from "resend"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { profile } from "@/lib/content"
import { renderContactEmail } from "@/lib/contact-email"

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
    console.error("Contact email not configured: RESEND_API_KEY is missing from the server environment.")
    return { ok: false, error: "not_configured" }
  }

  try {
    const resend = new Resend(apiKey)
    const emailContent = renderContactEmail({ name, email, message })
    const logo = await readFile(join(process.cwd(), "public", "logo-dn-white.png"))
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Nouveau message du portfolio — ${name}`,
      ...emailContent,
      attachments: [{ filename: "logo-dn.png", content: logo.toString("base64"), contentType: "image/png", contentId: "dn-logo" }],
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
