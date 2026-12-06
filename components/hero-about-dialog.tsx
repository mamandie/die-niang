"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowRight, Code2, Database, Server, Smartphone, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { skills } from "@/lib/content"

export function HeroAboutDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const { lang } = useLanguage()
  const fr = lang === "fr"

  return (
    <>
      <button type="button" className="hero-about-button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
        {fr ? "À propos de moi" : "About me"}
        <ArrowRight className="hero-button-arrow" size={35} strokeWidth={1.4} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="hero-about-dialog"
        aria-labelledby="hero-about-title"
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close()
        }}
      >
        <button type="button" className="about-dialog-close" onClick={() => dialog.current?.close()} aria-label={fr ? "Fermer la présentation" : "Close introduction"} autoFocus>
          <X size={18} aria-hidden="true" />
        </button>
        <div className="about-dialog-copy">
          <h2 id="hero-about-title">{fr ? "À propos de moi" : "About me"}</h2>
          <p>{t(dictionary.about.p1, lang)}</p>
          <p>{t(dictionary.about.p2, lang)}</p>
          <ul className="about-dialog-tags" aria-label="Technologies">
            {skills.flatMap(group => group.items).map(item => <li key={item}>#{item.toLowerCase().replaceAll(" ", "")}</li>)}
          </ul>
          <h3>Web & Mobile</h3>
          <div className="about-dialog-stack">
            <div><Code2 aria-hidden="true" /><span>React</span></div>
            <div><Server aria-hidden="true" /><span>Laravel</span></div>
            <div><Smartphone aria-hidden="true" /><span>Flutter</span></div>
            <div><Database aria-hidden="true" /><span>PostgreSQL</span></div>
          </div>
        </div>
        <figure className="about-dialog-portrait">
          <Image src="/die.jpeg" alt={fr ? "Portrait de Dié Niang" : "Dié Niang"} width={400} height={500} sizes="(max-width: 760px) 1px, 360px" className="object-cover" />
        </figure>
      </dialog>
    </>
  )
}
