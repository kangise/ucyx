<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useLanguage } from './composables/useLanguage'
import { useSiteContent } from './composables/useSiteContent'
import { serviceRouteMap } from './composables/useSiteData'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import HomePage from './components/HomePage.vue'
import ServicesPage from './components/ServicesPage.vue'
import SuccessStoriesPage from './components/SuccessStoriesPage.vue'
import ContactPage from './components/ContactPage.vue'

const { t, currentLanguage, setLanguage, onLanguageChange } = useLanguage()
const { content } = useSiteContent()

const initialRoutePath = window.location.pathname.replace(/\/$/, '') || '/'
if (initialRoutePath === '/services') {
  window.history.replaceState(null, '', '/' + window.location.search + '#service-paths')
} else if (initialRoutePath === '/company') {
  window.history.replaceState(null, '', '/' + window.location.search)
}

const routePath = computed(() => window.location.pathname.replace(/\/$/, '') || '/')
const isHomePage = computed(() => routePath.value === '/')
const isServicesPage = computed(() => Boolean(serviceRouteMap[routePath.value]))
const isEvidencePage = computed(() => routePath.value === '/success-stories')
const isContactPage = computed(() => routePath.value === '/contact')

const currentPageMeta = computed(() => {
  const activeServiceKey = serviceRouteMap[routePath.value]
  if (activeServiceKey && t.value.servicePages?.[activeServiceKey]?.meta) {
    return t.value.servicePages[activeServiceKey].meta
  }
  if (isServicesPage.value) return content.value.meta.services
  if (isEvidencePage.value) return content.value.meta.evidence
  if (isContactPage.value) return content.value.meta.contact
  return content.value.meta.home
})

function updatePageMeta() {
  const meta = currentPageMeta.value
  const pageUrl = 'https://ucyx.com' + (routePath.value === '/' ? '/' : routePath.value)
  document.title = meta.title

  const selectors = [
    ['meta[name="description"]', 'content', meta.description],
    ['meta[property="og:title"]', 'content', meta.title],
    ['meta[property="og:description"]', 'content', meta.description],
    ['meta[property="og:url"]', 'content', pageUrl],
    ['meta[name="twitter:title"]', 'content', meta.title],
    ['meta[name="twitter:description"]', 'content', meta.description],
    ['link[rel="canonical"]', 'href', pageUrl]
  ]

  for (const [selector, attribute, value] of selectors) {
    const element = document.querySelector(selector)
    if (element && value) element.setAttribute(attribute, value)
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
  <div class="site-shell">
    <SiteHeader :isHomePage="isHomePage" />

    <ServicesPage v-if="isServicesPage" :routePath="routePath" />
    <SuccessStoriesPage v-else-if="isEvidencePage" />
    <ContactPage v-else-if="isContactPage" />
    <HomePage v-else />

    <SiteFooter :isHomePage="isHomePage" />
  </div>
</template>
