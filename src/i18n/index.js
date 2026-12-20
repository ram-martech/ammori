import en from './en.json'
import te from './te.json'
import ta from './ta.json'
import kn from './kn.json'
import hi from './hi.json'
import ml from './ml.json'

// To add a language: create xx.json with the same keys as en.json and list it here.
// Missing keys fall back to English, so a partial translation is safe.
export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', dict: en },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', dict: te },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', dict: ta },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', dict: kn },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', dict: hi },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം', dict: ml },
]

export function translate(lang, key) {
  const l = LANGUAGES.find((x) => x.code === lang)
  return (l && l.dict[key]) || en[key] || key
}

export function isDraft(lang) {
  const l = LANGUAGES.find((x) => x.code === lang)
  return Boolean(l && l.dict._status)
}
