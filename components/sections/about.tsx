"use client"

import Image from "next/image"
import { ArrowUpRight, Code2 } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { profile, projects } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function About() {
  const { lang } = useLanguage()
  const fr = lang === "fr"

  return (
    <section id="about" className="about-section section-tint forest-section">
      <div className="page-shell content-section">
        <SectionHeading index="02" title={fr ? "Un peu plus sur moi" : "A little about me"} subtitle={fr ? "Développeuse Full Stack à Dakar, du web au mobile." : "Full Stack developer in Dakar, from web to mobile."} />
        <div className="about-layout">
          <Reveal>
            <figure className="about-portrait">
              <div className="about-photo"><Image src="/die.jpeg" alt={fr ? "Portrait de Dié Niang à Dakar" : "Dié Niang in Dakar"} fill sizes="(max-width: 640px) 85vw, 360px" className="object-cover" /></div>
              <figcaption><Code2 size={19} aria-hidden="true" /><span>{fr ? "Du frontend au backend." : "From frontend to backend."}</span></figcaption>
              <span className="portrait-corner" aria-hidden="true" />
            </figure>
          </Reveal>
          <Reveal delay={80}>
            <div className="about-body">
              <p className="about-greeting">{fr ? "Moi, c’est Dié" : "I’m Dié"}<span>.</span></p>
              <p>{t(dictionary.about.p1, lang)}</p>
              <p>{t(dictionary.about.p2, lang)}</p>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">{fr ? "Faisons connaissance" : "Let’s connect"}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <div className="about-facts"><div><strong>{String(projects.length).padStart(2, "0")}</strong><span>{fr ? "projets à découvrir" : "projects to explore"}</span></div><div><strong>Web <span>&</span> Mobile</strong><span>{fr ? "une vision de bout en bout" : "an end-to-end approach"}</span></div></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
