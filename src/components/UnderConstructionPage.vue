<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import ucyxLogo from '../assets/images/ucyx-logo.png'

const CONTACT_EMAIL = 'services@ucyx.com'
const COMPANY_NAME = 'UCYX LIMITED'

const copy = {
  en: {
    status: 'Site under construction',
    title: 'End-to-end solutions for brands going global.',
    body: 'UCYX helps brands take their business overseas, from choosing the right market to launching and growing there.',
    contactLabel: 'Get in touch'
  },
  'zh-CN': {
    status: '网站建设中',
    title: '为品牌出海提供全链路解决方案。',
    body: 'UCYX 帮助品牌走向海外，从选择市场，到落地执行与持续增长。',
    contactLabel: '联系我们'
  },
  'zh-TW': {
    status: '網站建設中',
    title: '為品牌出海提供全鏈路解決方案。',
    body: 'UCYX 協助品牌走向海外，從選擇市場，到落地執行與持續增長。',
    contactLabel: '聯絡我們'
  }
}

const { languages, currentLanguage, setLanguage } = useLanguage()
const text = computed(() => copy[currentLanguage.value] || copy.en)
const year = new Date().getFullYear()
</script>

<template>
  <div class="uc-page">
    <header class="uc-header">
      <img class="uc-logo" :src="ucyxLogo" alt="UCYX">
      <nav class="uc-lang" aria-label="Language">
        <button
          v-for="language in languages"
          :key="language.code"
          type="button"
          :class="{ active: language.code === currentLanguage }"
          :aria-pressed="language.code === currentLanguage"
          :lang="language.code"
          @click="setLanguage(language.code)"
        >{{ language.short }}</button>
      </nav>
    </header>

    <main class="uc-main">
      <span class="uc-status">{{ text.status }}</span>
      <h1>{{ text.title }}</h1>
      <p>{{ text.body }}</p>
      <div class="uc-contact">
        <span>{{ text.contactLabel }}</span>
        <a :href="'mailto:' + CONTACT_EMAIL">{{ CONTACT_EMAIL }}</a>
      </div>
    </main>

    <footer class="uc-footer">© {{ year }} {{ COMPANY_NAME }}</footer>
  </div>
</template>
