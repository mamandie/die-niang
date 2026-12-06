"use client"

import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { experiences } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Experience() {
  const { lang } = useLanguage()
  return (
    <section id="experience" className="page-shell content-section">
      <SectionHeading index="04" title={t(dictionary.experience.title, lang)} subtitle={t(dictionary.experience.subtitle, lang)} />
      <ol className="experience-list">{experiences.map(exp => <li key={exp.id}><Reveal><article className="experience-row"><div className="experience-meta"><p>{exp.company}</p><span>{exp.period}</span></div><div className="experience-copy"><h3>{t(exp.role, lang)}</h3><p>{t(exp.description, lang)}</p></div></article></Reveal></li>)}</ol>
    </section>
  )
}
