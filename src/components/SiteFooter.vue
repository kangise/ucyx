<script setup>
import { computed } from 'vue'
import { useSiteContent } from '../composables/useSiteContent'
import { siteImages } from '../composables/useSiteData'

defineProps({
  isHomePage: { type: Boolean, required: true }
})

const { content } = useSiteContent()
const { ucyxLogo } = siteImages
const year = new Date().getFullYear()
const mailHref = computed(() => 'mailto:' + content.value.common.email)
</script>

<template>
  <footer class="v2-footer">
    <div class="section-inner v2-footer-inner">
      <div class="v2-footer-brand">
        <a class="v2-brand" :href="isHomePage ? '#top' : '/'" aria-label="UCYX home">
          <img :src="ucyxLogo" alt="UCYX">
        </a>
        <p>{{ content.footer.statement }}</p>
      </div>

      <div class="v2-footer-contact">
        <a :href="mailHref">{{ content.common.email }}</a>
        <span>{{ content.footer.location }}</span>
      </div>

      <p class="v2-footer-legal">© {{ year }} UCYX. {{ content.footer.rights }}.</p>
    </div>
  </footer>
</template>
