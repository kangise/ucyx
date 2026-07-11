import { computed, ref } from 'vue'
import en from '../locales/en.json'
import zhCN from '../locales/zh-CN.json'
import zhTW from '../locales/zh-TW.json'

// UCYX uses a hand-rolled i18n (no i18n framework dependency). This composable
// owns the global language state so every component reads the same `t` and calls
// the same `setLanguage`. Language persists to localStorage and the <html lang>.
// NOTE: the language is module-scoped so all components share one instance.
// The site is a full-page-reload model, so state is read fresh on each load —
// no cross-navigation SPA state to reconcile.

const messages = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW
}

const languageAliases = {
  'en-us': 'en',
  'en_us': 'en',
  'zh-cn': 'zh-CN',
  'zh_cn': 'zh-CN',
  'zh-tw': 'zh-TW',
  'zh_tw': 'zh-TW'
}

function normalizeLanguage(value) {
  const normalized = String(value || '').trim()
  if (messages[normalized]) return normalized

  const alias = languageAliases[normalized.toLowerCase()]
  if (alias) return alias

  return ''
}

const defaultLanguage = 'en'
const queryLang = normalizeLanguage(new URLSearchParams(window.location.search).get('lang'))
const storedLanguage = window.localStorage.getItem('ucyx-language')
const normalizedStoredLanguage = normalizeLanguage(storedLanguage)
const initialLanguage = queryLang
  ? queryLang
  : normalizedStoredLanguage
    ? normalizedStoredLanguage
    : defaultLanguage

if (queryLang) {
  window.localStorage.setItem('ucyx-language', queryLang)
}

const languages = [
  { code: 'en', label: 'English', region: 'United States', flag: '🇺🇸', short: 'EN' },
  { code: 'zh-CN', label: '简体中文', region: '中国', flag: '🇨🇳', short: '简' },
  { code: 'zh-TW', label: '繁體中文', region: '香港', flag: '🇭🇰', short: '繁' }
]

const currentLanguage = ref(initialLanguage)

// `onChange` lets the App shell react to language switches (update meta, restart
// page animations). Registered once on mount, cleared on unmount.
const languageChangeListeners = new Set()

export function useLanguage() {
  const t = computed(() => messages[currentLanguage.value])
  const currentLanguageOption = computed(() =>
    languages.find((language) => language.code === currentLanguage.value) || languages[0]
  )

  function setLanguage(language) {
    if (!messages[language]) return
    currentLanguage.value = language
    window.localStorage.setItem('ucyx-language', language)
    document.documentElement.lang = language
    languageChangeListeners.forEach((listener) => listener())
  }

  function onLanguageChange(listener) {
    languageChangeListeners.add(listener)
    return () => languageChangeListeners.delete(listener)
  }

  return {
    t,
    languages,
    currentLanguage,
    currentLanguageOption,
    setLanguage,
    onLanguageChange
  }
}
