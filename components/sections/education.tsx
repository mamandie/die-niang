"use client"

import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { education } from "@/lib/content"

export function Education() {
  const { lang } = useLanguage()
  return (
    <section id="education" className="section-tint"><div className="page-shell content-section">
      <SectionHeading index="05" title={t(dictionary.education.title, lang)} subtitle={t(dictionary.education.subtitle, lang)} />
      <div className="education-grid">{education.map((item, i) => <Reveal key={`${item.degree}-${item.school}`} delay={i * 60}><article className="education-item"><div className="education-top"><span className="eyebrow">0{i + 1}</span><ArrowUpRight size={20} strokeWidth={1} aria-hidden="true" /></div><p className="education-degree">{item.degree}</p><h3>{t(item.field, lang)}</h3><p className="education-school">{item.school}</p></article></Reveal>)}</div>
    </div></section>
  )
}
