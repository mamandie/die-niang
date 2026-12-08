"use client"

import Image from "next/image"
import { useActionState, useEffect, useRef, useState, type ChangeEvent } from "react"
import { useFormStatus } from "react-dom"
import { CheckCircle2, AlertCircle, Send, ArrowUpRight, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { profile } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { sendContactMessage } from "@/app/actions/contact"
import contactBackground from "@/public/Espace de travail du développeur Néon.png"

function SubmitButton() {
  const { pending } = useFormStatus()
  const { lang } = useLanguage()
  return (
    <Button type="submit" size="lg" className="w-full gap-2" disabled={pending}>
      {pending ? (
        t(dictionary.contact.sending, lang)
      ) : (
        <>
          {t(dictionary.contact.send, lang)}
          <Send className="h-4 w-4" />
        </>
      )}
    </Button>
  )
}

export function Contact() {
  const { lang } = useLanguage()
  const [state, formAction] = useActionState(sendContactMessage, null)
  const formRef = useRef<HTMLFormElement>(null)
  const [fields, setFields] = useState({ firstName: "", name: "", email: "", phone: "", message: "" })
  const errors = {
    not_configured: process.env.NODE_ENV === "development" ? dictionary.contact.localConfigurationError : dictionary.contact.unavailable,
    missing_fields: dictionary.contact.missingFields,
    invalid_email: dictionary.contact.invalidEmail,
    invalid_phone: dictionary.contact.invalidPhone,
    too_long: dictionary.contact.tooLong,
    send_failed: dictionary.contact.error,
  }
  const errorMessage = state?.error && state.error in errors
    ? errors[state.error as keyof typeof errors]
    : dictionary.contact.error

  function updateField(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setFields(current => ({ ...current, [name]: value }))
  }

  useEffect(() => {
    if (state?.ok) {
      setFields({ firstName: "", name: "", email: "", phone: "", message: "" })
      formRef.current?.reset()
    }
  }, [state])

  return (
    <section id="contact" className="contact-section forest-section">
      <div className="contact-background" aria-hidden="true">
        <Image src={contactBackground} alt="" fill sizes="100vw" placeholder="blur" className="contact-backdrop" />
      </div>
      <div className="contact-content page-shell content-section">
        <SectionHeading
          index="07"
          title={t(dictionary.contact.title, lang)}
          subtitle={t(dictionary.contact.subtitle, lang)}
        />

        <div className="contact-layout">
          <Reveal>
            <div>
              <a
                href={`mailto:${profile.email}`}
                className="contact-email"
              >
                {profile.email}
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="contact-note">{lang === "fr" ? "Une application à imaginer, un produit à développer ou simplement envie d’échanger ? Je serai ravie d’en discuter." : "An application to imagine, a product to build, or just a conversation? I’d love to hear from you."}</p>
              <div className="contact-socials">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form ref={formRef} action={formAction} className="contact-form space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{t(dictionary.contact.firstName, lang)}</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={fields.firstName}
                    onChange={updateField}
                    autoComplete="given-name"
                    required
                    maxLength={100}
                    placeholder={t(dictionary.contact.firstNamePlaceholder, lang)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">{t(dictionary.contact.name, lang)}</Label>
                  <Input
                    id="name"
                    name="name"
                    value={fields.name}
                    onChange={updateField}
                    autoComplete="family-name"
                    required
                    maxLength={200}
                    placeholder={t(dictionary.contact.namePlaceholder, lang)}
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">{t(dictionary.contact.email, lang)}</Label>
                  <Input
                    id="email"
                    name="email"
                    value={fields.email}
                    onChange={updateField}
                    type="email"
                    autoComplete="email"
                    required
                    placeholder={t(dictionary.contact.emailPlaceholder, lang)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t(dictionary.contact.phone, lang)}</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={fields.phone}
                    onChange={updateField}
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    placeholder={t(dictionary.contact.phonePlaceholder, lang)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t(dictionary.contact.message, lang)}</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={fields.message}
                  onChange={updateField}
                  required
                  maxLength={5000}
                  rows={6}
                  placeholder={t(dictionary.contact.messagePlaceholder, lang)}
                />
              </div>

              <SubmitButton />

              {state?.ok && (
                <p role="status" className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                  {t(dictionary.contact.success, lang)}
                </p>
              )}
              {state && !state.ok && (
                <p role="alert" className="flex items-center gap-2 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  {t(errorMessage, lang)}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
