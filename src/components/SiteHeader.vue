<script setup>
import { onUnmounted, ref } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { useSiteContent } from '../composables/useSiteContent'
import { siteImages } from '../composables/useSiteData'

defineProps({
  isHomePage: { type: Boolean, default: false }
})

const { languages, currentLanguage, currentLanguageOption, setLanguage } = useLanguage()
const { content } = useSiteContent()
const { ucyxLogo } = siteImages

const mobileMenuOpen = ref(false)
const languageMenuOpen = ref(false)

function setBodyMenuState(open) {
  document.body.classList.toggle('menu-open', open)
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
  setBodyMenuState(false)
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
  languageMenuOpen.value = false
  setBodyMenuState(mobileMenuOpen.value)
}

function toggleLanguageMenu() {
  languageMenuOpen.value = !languageMenuOpen.value
}

function closeLanguageOnBlur(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    languageMenuOpen.value = false
  }
}

function selectLanguage(code) {
  setLanguage(code)
  languageMenuOpen.value = false
  closeMobileMenu()
}

onUnmounted(() => setBodyMenuState(false))
</script>

<template>
  <header class="v2-header">
    <div class="v2-header-inner">
      <a class="v2-brand" :href="isHomePage ? '#top' : '/'" aria-label="UCYX home">
        <img :src="ucyxLogo" alt="UCYX">
      </a>

      <div class="v2-header-actions">
        <div class="v2-language" @focusout="closeLanguageOnBlur">
          <button
            class="v2-language-button"
            type="button"
            :aria-label="content.nav.language"
            :aria-expanded="languageMenuOpen"
            @click="toggleLanguageMenu"
            @keydown.escape="languageMenuOpen = false"
          >
            <span>{{ currentLanguageOption.short }}</span>
            <span aria-hidden="true">⌄</span>
          </button>
          <div v-if="languageMenuOpen" class="v2-language-menu" role="listbox">
            <button
              v-for="language in languages"
              :key="language.code"
              class="v2-language-option"
              :class="{ active: language.code === currentLanguage }"
              type="button"
              role="option"
              :aria-selected="language.code === currentLanguage"
              @click="selectLanguage(language.code)"
            >
              <span>{{ language.label }}</span>
              <span>{{ language.short }}</span>
            </button>
          </div>
        </div>

        <a class="button button-small v2-contact-button" href="/contact">{{ content.nav.contact }}</a>

        <button
          class="v2-menu-button"
          :class="{ open: mobileMenuOpen }"
          type="button"
          :aria-label="mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-navigation"
          @click="toggleMobileMenu"
          @keydown.escape="closeMobileMenu"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <nav
    id="mobile-navigation"
    class="v2-mobile-nav"
    :class="{ open: mobileMenuOpen }"
    :aria-label="content.nav.aria"
    :aria-hidden="!mobileMenuOpen"
    :inert="!mobileMenuOpen"
    @keydown.escape="closeMobileMenu"
  >
    <a href="/contact" @click="closeMobileMenu">{{ content.nav.contact }}</a>
  </nav>
</template>
