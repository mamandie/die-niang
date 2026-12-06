"use client"

import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { dictionary, t } from "@/lib/i18n"
import { profile } from "@/lib/content"

export function Footer() {
  const { lang } = useLanguage()
  return (
    <footer className="footer-section forest-section">
      <div className="site-footer page-shell"><a href="#top" className="wordmark">dié niang<span>.</span></a><p>&copy; {new Date().getFullYear()} {profile.name}. {t(dictionary.footer.built, lang)}</p><a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a></div>
    </footer>
  )
}
