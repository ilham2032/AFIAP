import { useLanguage } from '../hooks/useLanguage'

const languages = [
  { value: 'az', label: 'Azərbaycan dili', shortLabel: 'AZ' },
  { value: 'ru', label: 'Русский', shortLabel: 'RU' },
  { value: 'en', label: 'English', shortLabel: 'EN' },
] as const

type LanguageSelectorProps = {
  compact?: boolean
  onChange?: () => void
}

const LanguageSelector = ({ compact = false, onChange }: LanguageSelectorProps) => {
  const { language, setLanguage, t } = useLanguage()

  return (
    <label className={`flex items-center gap-2 ${compact ? 'w-full' : ''}`}>
      <span className="sr-only">{t('Select language')}</span>
      {compact && (
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
          {t('Language')}
        </span>
      )}
      <select
        value={language}
        onChange={(event) => {
          setLanguage(event.target.value as typeof language)
          onChange?.()
        }}
        className={`min-h-10 rounded-xl border border-blue-100 bg-[#f4f7fc] px-3 text-sm font-semibold text-[#0a1628] outline-none transition hover:border-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
          compact ? 'w-full' : 'w-[4.5rem]'
        }`}
        aria-label={t('Select language')}
      >
        {languages.map((option) => (
          <option key={option.value} value={option.value}>
            {compact ? option.label : option.shortLabel}
          </option>
        ))}
      </select>
    </label>
  )
}

export default LanguageSelector
