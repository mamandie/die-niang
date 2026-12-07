"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { flushSync } from "react-dom"
import { ArrowDown, ArrowRight, BrainCircuit, Code2, Database, Github, Laptop, Linkedin, Mail } from "lucide-react"
import { AmbientField } from "@/components/ambient-field"
import { BrandMark } from "@/components/brand-mark"
import { HeroAboutDialog } from "@/components/hero-about-dialog"
import { LetterReveal } from "@/components/letter-reveal"
import { useLanguage } from "@/components/language-provider"
import { profile } from "@/lib/content"

export function Hero() {
  const [portfolioOpen, setPortfolioOpen] = useState(false)
  const { lang } = useLanguage()
  const fr = lang === "fr"

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("#portfolio-content, .footer-section")
    sections.forEach(section => { section.inert = !portfolioOpen })
    return () => sections.forEach(section => { section.inert = false })
  }, [portfolioOpen])

  useEffect(() => {
    const closeIntro = () => {
      if (!window.location.hash || window.location.hash === "#top") setPortfolioOpen(false)
    }
    window.addEventListener("hashchange", closeIntro)
    return () => window.removeEventListener("hashchange", closeIntro)
  }, [])

  function openPortfolio(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Reveal and unlock before the browser follows the anchor, keeping its smooth scroll.
    flushSync(() => setPortfolioOpen(true))
  }

  return (
    <section id="top" className="hero-section" data-portfolio-open={portfolioOpen} aria-labelledby="hero-title">
      <AmbientField />
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-greeting"><span className="hero-status-dot" aria-hidden="true" /><span aria-hidden="true">👋</span> {fr ? "Bonjour, moi c’est" : "Hello, I’m"}</p>
          <div className="hero-introduction">
            <h1 id="hero-title" className="hero-title"><LetterReveal key={`name-${lang}`} text="Dié Niang" delay={180} stagger={55} /><span className="hero-title-dot" aria-hidden="true">.</span></h1>
            <p className="hero-role"><LetterReveal key={`role-${lang}`} text={fr ? "Développeuse Full Stack" : "Full Stack Developer"} delay={850} stagger={24} /></p>
            <p className="hero-description"><LetterReveal key={`description-${lang}`} text={fr ? "Je conçois et développe des solutions digitales modernes, performantes et centrées sur l’utilisateur." : "I design and build modern, high-performance digital solutions with people at their heart."} delay={1550} stagger={12} /></p>
          </div>
          <div className="hero-actions">
            <a href="#projects" className="hero-project-button" onClick={openPortfolio}><Code2 size={20} aria-hidden="true" /><span>{fr ? "Mes projets" : "My projects"}</span><ArrowRight className="hero-project-arrow" size={21} aria-hidden="true" /></a>
            <HeroAboutDialog />
          </div>
          <div className="hero-socials" aria-label={fr ? "Me retrouver" : "Find me online"}>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={23} fill="currentColor" strokeWidth={0.5} /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={23} strokeWidth={2} /></a>
            <a href={`mailto:${profile.email}`} aria-label={fr ? "M’envoyer un email" : "Email me"}><Mail size={23} strokeWidth={2} /></a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual-frame" />
          <div className="hero-orbit" />
          <div className="hero-emblem"><BrandMark gradient /></div>
          <span className="hero-tech hero-tech-code"><Code2 /></span>
          <span className="hero-tech hero-tech-data"><Database /></span>
          <span className="hero-tech hero-tech-web"><Laptop /></span>
          <span className="hero-tech hero-tech-ideas"><BrainCircuit /></span>
          <span className="hero-orbit-dot hero-orbit-dot-one" />
          <span className="hero-orbit-dot hero-orbit-dot-two" />
        </div>
      </div>
      <a href="#projects" className="hero-work-link" onClick={openPortfolio}>
        <span>{fr ? "Dernières réalisations" : "Latest works"}</span>
        <ArrowDown size={31} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>
  )
}
