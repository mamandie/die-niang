"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { AmbientField } from "@/components/ambient-field"
import { BrandMark } from "@/components/brand-mark"
import { HeroAboutDialog } from "@/components/hero-about-dialog"
import { useLanguage } from "@/components/language-provider"
import { profile } from "@/lib/content"

export function Hero() {
  const { lang } = useLanguage()
  const fr = lang === "fr"

  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <AmbientField />
      <div className="hero-emblem" aria-hidden="true"><BrandMark gradient /></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">Dié Niang</h1>
          <p className="hero-role">{fr ? "Développeuse Full Stack" : "Full Stack Developer"}</p>
          <HeroAboutDialog />
        </div>
      </div>
      <div className="hero-socials" aria-label={fr ? "Me retrouver" : "Find me online"}>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={29} fill="currentColor" strokeWidth={0.5} /></a>
        <a href={`mailto:${profile.email}`} aria-label={fr ? "M’envoyer un email" : "Email me"}><Mail size={30} strokeWidth={2} /></a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={29} strokeWidth={2} /></a>
      </div>
      <a href="#projects" className="hero-work-link">
        <span>{fr ? "Dernières réalisations" : "Latest works"}</span>
        <ArrowDown size={31} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>
  )
}
