"use client"

import Image from "next/image"
import { Code, Smartphone, Server, Layers, type LucideIcon } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { services } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import servicesBackground from "@/public/Espace de travail du développeur Néon.png"

const icons: Record<string, LucideIcon> = { code: Code, smartphone: Smartphone, server: Server, layers: Layers }

export function Services() {
  const { lang } = useLanguage()
  return (
    <section id="services" className="services-section forest-section">
      <div className="services-background" aria-hidden="true">
        <Image src={servicesBackground} alt="" fill sizes="100vw" placeholder="blur" className="services-backdrop" />
      </div>
      <div className="services-content page-shell content-section">
        <SectionHeading index="06" title={lang === "fr" ? "Ce que nous pouvons construire" : "What we can build together"} subtitle={t(dictionary.services.subtitle, lang)} />
        <div className="services-grid">{services.map((service, i) => {
          const Icon = icons[service.icon]
          return (
            <Reveal key={service.id} delay={i * 50}>
              <article className="service-item">
                <Icon size={26} strokeWidth={1.2} aria-hidden="true" />
                <h3>{t(service.title, lang)}</h3>
                <p>{t(service.description, lang)}</p>
              </article>
            </Reveal>
          )
        })}</div>
      </div>
    </section>
  )
}
