<script setup>
// Temporary: the site serves only the under-construction page.
// The previous pages (HomePage, ServicesPage, SuccessStoriesPage, ContactPage,
// SiteHeader, SiteFooter) are kept in src/components but disconnected here.
// Any path renders this page; vercel.json redirects the old page URLs to "/".
import { onMounted, onUnmounted } from 'vue'
import { useLanguage } from './composables/useLanguage'
import UnderConstructionPage from './components/UnderConstructionPage.vue'

const { currentLanguage, setLanguage, onLanguageChange } = useLanguage()

const meta = {
  en: {
    title: 'UCYX | End-to-end solutions for brands going global',
    description: 'UCYX helps brands take their business overseas, from choosing the right market to launching and growing there.'
  },
  'zh-CN': {
    title: 'UCYX | 品牌出海全链路解决方案',
    description: 'UCYX 帮助品牌走向海外，从选择市场，到落地执行与持续增长。'
  },
  'zh-TW': {
    title: 'UCYX | 品牌出海全鏈路解決方案',
    description: 'UCYX 協助品牌走向海外，從選擇市場，到落地執行與持續增長。'
  }
}

function updatePageMeta() {
  const { title, description } = meta[currentLanguage.value] || meta.en
  document.title = title
  const selectors = [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description]
  ]
  for (const [selector, value] of selectors) {
    document.querySelector(selector)?.setAttribute('content', value)
  }
}

const cleanupLanguage = onLanguageChange(updatePageMeta)

onMounted(() => {
  setLanguage(currentLanguage.value)
  updatePageMeta()
})

onUnmounted(() => {
  if (cleanupLanguage) cleanupLanguage()
})
</script>

<template>
  <UnderConstructionPage />
</template>
