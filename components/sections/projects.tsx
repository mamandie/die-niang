"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { ArrowUpRight, Github, Smartphone } from "lucide-react"
import { AyosStaffMockup } from "@/components/ayos-staff-mockup"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import type { Project } from "@/lib/content"
import { SectionHeading } from "@/components/section-heading"

export function Projects({ projects }: { projects: Project[] }) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { lang } = useLanguage()
  const fr = lang === "fr"

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline || !window.IntersectionObserver) return
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")

    const startMotion = () => {
      if (motionPreference.matches) return () => {}
      const items = Array.from(timeline.querySelectorAll<HTMLElement>(".project-row")).map(row => ({
        row,
        preview: row.querySelector<HTMLElement>(".project-preview")!,
        link: row.querySelector<HTMLAnchorElement>(".project-preview-link")!,
        settled: false,
      }))
      let frame = 0

      const updateMockups = () => {
        frame = 0
        // Read the stationary containers first: animated links never affect these measurements.
        const bounds = items.map(({ preview }) => preview.getBoundingClientRect())
        const viewport = window.innerHeight
        const positions = bounds.map((rect, index) => {
          const centerY = rect.top + rect.height / 2
          const progress = Math.max(0, Math.min(1, (viewport * 1.08 - centerY) / (viewport * 0.58)))
          const previous = bounds[index - 1]
          const remaining = Math.pow(1 - progress, 2)
          return {
            progress,
            x: previous ? (previous.left + previous.width / 2 - rect.left - rect.width / 2) * Math.pow(1 - progress, 4) : 0,
            y: (previous ? previous.top + previous.height / 2 - centerY + 24 : -100) * remaining,
            scale: 1 - 0.18 * remaining,
            rotation: (index % 2 ? -3 : 3) * remaining,
          }
        })

        items.forEach((item, index) => {
          if (item.settled) return
          const { progress, x, y, scale, rotation } = positions[index]
          if (progress === 1) {
            item.settled = true
            item.link.dataset.mockupMotion = "settled"
            item.link.removeAttribute("style")
            return
          }
          item.link.dataset.mockupMotion = progress > 0 ? "moving" : "waiting"
          item.link.style.setProperty("--mockup-x", `${x.toFixed(2)}px`)
          item.link.style.setProperty("--mockup-y", `${y.toFixed(2)}px`)
          item.link.style.setProperty("--mockup-scale", scale.toFixed(4))
          item.link.style.setProperty("--mockup-rotation", `${rotation.toFixed(3)}deg`)
          item.link.style.setProperty("--mockup-opacity", String(Math.min(1, progress * 4)))
        })
      }
      const schedule = () => {
        if (!frame) frame = window.requestAnimationFrame(updateMockups)
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute("data-project-revealed", "true")
          observer.unobserve(entry.target)
        })
      }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" })
      const resizeObserver = new ResizeObserver(schedule)
      items.forEach(({ row }) => observer.observe(row))
      resizeObserver.observe(timeline)
      window.addEventListener("scroll", schedule, { passive: true })
      window.addEventListener("resize", schedule)
      schedule()

      return () => {
        observer.disconnect()
        resizeObserver.disconnect()
        window.removeEventListener("scroll", schedule)
        window.removeEventListener("resize", schedule)
        window.cancelAnimationFrame(frame)
        items.forEach(({ row, link }) => {
          row.removeAttribute("data-project-revealed")
          delete link.dataset.mockupMotion
          link.removeAttribute("style")
        })
      }
    }
    let stopMotion = startMotion()
    const changeMotion = () => { stopMotion(); stopMotion = startMotion() }
    motionPreference.addEventListener("change", changeMotion)
    return () => { stopMotion(); motionPreference.removeEventListener("change", changeMotion) }
  }, [])

  return (
    <section id="projects" className="page-shell content-section projects-section">
      <SectionHeading index="01" title={fr ? "Mes réalisations" : "Selected work"} subtitle={fr ? "Du web, du mobile. Et surtout, du concret." : "Web, mobile, and ideas brought to life."} />
      <div className="project-timeline" ref={timelineRef}>
        {projects.map((project, i) => (
          <div key={project.id} className={`project-row project-${project.id} ${i % 2 ? "project-reversed" : ""}`} style={{ zIndex: projects.length - i }}>
            <div className="project-preview">
              <span className="timeline-dot" aria-hidden="true" />
              <a href={project.demoUrl || project.repoUrl || "#contact"} target={project.demoUrl || project.repoUrl ? "_blank" : undefined} rel="noopener noreferrer" className="project-preview-link" aria-label={`${t(dictionary.projects.demo, lang)} — ${project.title}${project.demoUrl || project.repoUrl ? (fr ? " (nouvel onglet)" : " (new tab)") : ""}`}>
                <span className="project-preview-label" aria-hidden="true"><span>{project.title}</span><ArrowUpRight size={16} /></span>
                {project.id === "ayos-staff" ? (
                  <AyosStaffMockup lang={lang} />
                ) : project.image ? (
                  <div className="project-device">
                    <div className="device-screen"><div className="browser-bar" aria-hidden="true"><span /><span /><span /><span className="browser-title">{project.title}</span></div><div className="project-screen"><Image src={project.image} alt={`${fr ? "Aperçu de" : "Preview of"} ${project.title}`} fill sizes="(max-width: 639px) 70vw, (max-width: 899px) 34vw, 360px" className="object-cover object-top" /></div></div>
                    <span className="device-base" aria-hidden="true" />
                  </div>
                ) : (
                  <div className="project-placeholder"><Smartphone size={48} strokeWidth={1.4} aria-hidden="true" /><strong>{project.title}</strong></div>
                )}
              </a>
            </div>
            <article className="project-description">
              <span className="project-category">{String(i + 1).padStart(2, "0")} / {project.format === "web-mobile" ? (fr ? "Plateforme web & mobile · Intérim hôtelier" : "Web & mobile platform · Hospitality staffing") : project.format === "mobile" ? (fr ? "Application mobile" : "Mobile application") : (fr ? "Développement web" : "Web development")}</span>
              <h3>{project.title}</h3>
              <p>{t(project.description, lang)}</p>
              <ul className="project-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>#{tag.toLowerCase().replaceAll(" ", "")}</li>)}</ul>
              <div className="project-links">
                {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.format === "mobile" ? (fr ? "Voir sur l’App Store" : "View on the App Store") : t(dictionary.projects.demo, lang)} — ${project.title}`}>{project.format === "mobile" ? (fr ? "Voir sur l’App Store" : "View on the App Store") : t(dictionary.projects.demo, lang)}<ArrowUpRight size={17} aria-hidden="true" /></a>}
                {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-code" aria-label={`GitHub — ${project.title}`}><Github size={16} aria-hidden="true" />Code</a>}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
