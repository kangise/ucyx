<script setup>
import { computed } from 'vue'
import { useSiteContent } from '../composables/useSiteContent'

const { content } = useSiteContent()
const mailHref = computed(() =>
  'mailto:' + content.value.common.email + '?subject=' + encodeURIComponent(content.value.contact.subject)
)
</script>

<template>
  <main id="top" class="page-main contact-page">
    <section class="page-hero contact-page-hero">
      <div class="section-inner page-hero-inner">
        <span class="eyebrow">{{ content.contact.eyebrow }}</span>
        <h1>{{ content.contact.title }}</h1>
        <p class="page-lead">{{ content.contact.intro }}</p>

        <div class="contact-direct">
          <div>
            <span>{{ content.contact.emailLabel }}</span>
            <a :href="mailHref">{{ content.common.email }}</a>
          </div>
          <div>
            <span>{{ content.contact.responseLabel }}</span>
            <strong>{{ content.contact.response }}</strong>
          </div>
        </div>

        <div class="v2-actions">
          <a class="button" :href="mailHref">{{ content.contact.cta }}</a>
        </div>
      </div>
    </section>

    <section class="v2-section">
      <div class="section-inner">
        <header class="v2-section-head">
          <h2>{{ content.contact.stepsTitle }}</h2>
        </header>

        <div class="contact-steps">
          <article v-for="step in content.contact.steps" :key="step.label" class="contact-step">
            <span>{{ step.label }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="v2-section v2-section-soft">
      <div class="section-inner contact-brief-layout">
        <header class="v2-section-head">
          <h2>{{ content.contact.briefTitle }}</h2>
          <p>{{ content.contact.privacy }}</p>
        </header>
        <ul class="brief-list">
          <li v-for="item in content.contact.brief" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>
  </main>
</template>
