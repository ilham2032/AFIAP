import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations } from '../i18n/translations'
import { LanguageContext, type Language } from './language-context'

const isLanguage = (value: string | null): value is Language =>
  value === 'az' || value === 'ru' || value === 'en'

const getInitialLanguage = (): Language => {
  const savedLanguage = localStorage.getItem('afiap-language')
  return isLanguage(savedLanguage) ? savedLanguage : 'en'
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    localStorage.setItem('afiap-language', language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (text: string) => translations[language][text] ?? text,
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
