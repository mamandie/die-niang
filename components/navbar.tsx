"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X, Moon, Sun, Send } from "lucide-react"
import { BrandMark } from "@/components/brand-mark"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { useTheme } from "@/components/theme-provider"

const mainSections = ["projects", "about", "experience"] as const
const allSections = ["projects", "about", "skills", "experience", "education", "services", "contact"] as const

export function Navbar() {
  const { lang, toggle } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [overDarkSection, setOverDarkSection] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const fr = lang === "fr"

  useEffect(() => {
    const darkSections = Array.from(document.querySelectorAll<HTMLElement>(".forest-section"))
    const updateHeader = () => {
      setScrolled(window.scrollY > 80)
      const nav = navRef.current
      if (theme !== "light" || !nav) {
        setOverDarkSection(false)
        return
      }
      // The fixed navigation needs the colors of the section beneath it.
      const bounds = nav.getBoundingClientRect()
      const midpoint = bounds.top + bounds.height / 2
      setOverDarkSection(darkSections.some(section => {
        const rect = section.getBoundingClientRect()
        return rect.top <= midpoint && rect.bottom > midpoint
      }))
    }
    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
    window.addEventListener("resize", updateHeader)
    const resizeObserver = new ResizeObserver(updateHeader)
    resizeObserver.observe(document.body)
    return () => {
      window.removeEventListener("scroll", updateHeader)
      window.removeEventListener("resize", updateHeader)
      resizeObserver.disconnect()
    }
  }, [theme])

  useEffect(() => {
    if (!open) return
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onEscape)
    return () => window.removeEventListener("keydown", onEscape)
  }, [open])

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${overDarkSection ? " over-dark-section" : ""}${open ? " menu-open" : ""}`}>
      <a href="#main-content" className="skip-link">{fr ? "Aller au contenu" : "Skip to content"}</a>
      <div className="header-shell">
        <nav ref={navRef} className="main-nav" aria-label={fr ? "Navigation principale" : "Main navigation"}>
          <a href="#top" className="header-brand" onClick={() => setOpen(false)} aria-label="Dié Niang — Accueil"><BrandMark /></a>
          <div className="desktop-nav">
            {mainSections.map(section => <a key={section} href={`#${section}`}>{t(dictionary.nav[section], lang)}</a>)}
          </div>
          <div className="header-actions">
            <button type="button" className="header-theme-toggle" onClick={toggleTheme} aria-label={theme === "dark" ? (fr ? "Activer le mode clair" : "Switch to light mode") : (fr ? "Activer le mode sombre" : "Switch to dark mode")} title={fr ? (theme === "dark" ? "Mode clair" : "Mode sombre") : (theme === "dark" ? "Light mode" : "Dark mode")}>
              {theme === "dark" ? <Sun size={21} strokeWidth={1.7} aria-hidden="true" /> : <Moon size={21} strokeWidth={1.7} aria-hidden="true" />}
            </button>
            <a href="#contact" className="header-contact" aria-label={fr ? "Me contacter" : "Get in touch"}><Send size={23} strokeWidth={1.7} aria-hidden="true" /></a>
            <button type="button" className="header-menu-toggle" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? (fr ? "Fermer le menu" : "Close menu") : (fr ? "Ouvrir le menu" : "Open menu")}>
              {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </nav>
        {open && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label={fr ? "Menu de navigation" : "Navigation menu"}>
            {allSections.map(section => <a key={section} href={`#${section}`} onClick={() => setOpen(false)}>{t(dictionary.nav[section], lang)}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
            <div className="menu-settings">
              <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? (fr ? "Activer le mode clair" : "Switch to light mode") : (fr ? "Activer le mode sombre" : "Switch to dark mode")}>
                {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
                {fr ? (theme === "dark" ? "Mode clair" : "Mode sombre") : (theme === "dark" ? "Light mode" : "Dark mode")}
              </button>
              <button type="button" onClick={toggle} aria-label={fr ? "Switch to English" : "Passer en français"}>{lang.toUpperCase()} <span>{fr ? "English" : "Français"}</span></button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
