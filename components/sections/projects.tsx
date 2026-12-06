"use client"

import Image from "next/image"
import { ArrowUpRight, Github, Smartphone } from "lucide-react"
import { AyosStaffMockup } from "@/components/ayos-staff-mockup"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import type { Project } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Projects({ projects }: { projects: Project[] }) {
  const { lang } = useLanguage()
  const fr = lang === "fr"

  return (
    <section id="projects" className="page-shell content-section projects-section">
      <SectionHeading index="01" title={fr ? "Mes réalisations" : "Selected work"} subtitle={fr ? "Du web, du mobile. Et surtout, du concret." : "Web, mobile, and ideas brought to life."} />
      <div className="project-timeline">
        {projects.map((project, i) => (
          <Reveal key={project.id} className={`project-row project-color-${i % 5} ${i % 2 ? "project-reversed" : ""}`}>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="project-preview">
              {project.id === "ayos-staff" ? (
                <AyosStaffMockup lang={lang} />
              ) : project.image ? (
                <a href={project.demoUrl || project.repoUrl || "#contact"} target={project.demoUrl || project.repoUrl ? "_blank" : undefined} rel="noopener noreferrer" className="project-device" aria-label={`${t(dictionary.projects.demo, lang)} — ${project.title}`}>
                  <div className="device-screen"><div className="browser-bar" aria-hidden="true"><span /><span /><span /><span className="browser-title">{project.title}</span></div><div className="project-screen"><Image src={project.image} alt={`${fr ? "Aperçu de" : "Preview of"} ${project.title}`} fill sizes="(max-width: 768px) 90vw, 520px" className="object-cover object-top" /></div></div>
                  <span className="device-base" aria-hidden="true" />
                </a>
              ) : (
                <div className="project-placeholder"><Smartphone size={48} strokeWidth={1.4} aria-hidden="true" /><strong>{project.title}</strong></div>
              )}
            </div>
            <article className="project-description">
              <span className="project-category">{String(i + 1).padStart(2, "0")} / {project.format === "web-mobile" ? (fr ? "Plateforme web & mobile · Intérim hôtelier" : "Web & mobile platform · Hospitality staffing") : project.format === "mobile" ? (fr ? "Application mobile" : "Mobile application") : (fr ? "Développement web" : "Web development")}</span>
              <h3>{project.title}</h3>
              <p>{t(project.description, lang)}</p>
              <ul className="project-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>#{tag.toLowerCase().replaceAll(" ", "")}</li>)}</ul>
              <div className="project-links">
                {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.format === "mobile" ? (fr ? "Voir le site" : "Visit website") : t(dictionary.projects.demo, lang)} — ${project.title}`}>{project.format === "mobile" ? (fr ? "Voir le site" : "Visit website") : t(dictionary.projects.demo, lang)}<ArrowUpRight size={17} aria-hidden="true" /></a>}
                {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-code" aria-label={`GitHub — ${project.title}`}><Github size={16} aria-hidden="true" />Code</a>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
