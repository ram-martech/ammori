import { createContext, useContext, useEffect, useState } from 'react'
import { LANGUAGES, translate, isDraft } from '../i18n'
import site from '../config/site.json'

const LanguageContext = createContext(null)
const KEY = 'ammori-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY)
      return LANGUAGES.some((l) => l.code === saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(KEY, lang) } catch { /* private mode */ }
  }, [lang])

  const value = { lang, setLang, t: (key) => translate(lang, key).replace('{days}', site.deliveryTime), draft: isDraft(lang) }
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext)
