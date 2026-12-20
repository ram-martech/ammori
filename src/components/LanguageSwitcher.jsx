import { Languages } from 'lucide-react'
import { LANGUAGES } from '../i18n'
import { useLanguage } from '../context/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  return (
    <label className="flex items-center gap-1.5 rounded-full border border-maroon/15 px-3 py-1.5 text-sm">
      <Languages size={16} aria-hidden="true" />
      <span className="sr-only">{t('lang.label')}</span>
      <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent text-sm font-semibold focus:outline-none">
        {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
      </select>
    </label>
  )
}
