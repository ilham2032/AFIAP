import { createContext } from 'react'

export type Language = 'az' | 'ru' | 'en'

export type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (text: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
