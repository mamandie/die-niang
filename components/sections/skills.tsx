"use client"

import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { skills } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Skills() {
  const { lang } = useLanguage()
  return (
    <section id="skills" className="page-shell content-section">
      <SectionHeading index="03" title={lang === "fr" ? "Ma boîte à outils" : "My toolbox"} subtitle={t(dictionary.skills.subtitle, lang)} />
      <div className="skills-grid">{skills.map((group, i) => <Reveal key={group.category.en} delay={i * 50}><div className="skill-group"><span className="eyebrow">0{i + 1}</span><h3>{t(group.category, lang)}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div></Reveal>)}</div>
    </section>
  )
}
