"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { Lang } from "@/lib/content"

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr")

  useEffect(() => {
    // Keep the French URL stable for indexing; an explicit language choice still persists.
    try {
      const stored = localStorage.getItem("lang")
      if (stored === "fr" || stored === "en") setLang(stored)
    } catch { /* The French content remains usable without local storage. */ }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      try { localStorage.setItem("lang", lang) } catch { /* Language switching still works. */ }
      document.documentElement.lang = lang
    }
  }, [lang])

  const toggle = () => setLang((prev) => (prev === "fr" ? "en" : "fr"))

  return <LanguageContext.Provider value={{ lang, setLang, toggle }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
