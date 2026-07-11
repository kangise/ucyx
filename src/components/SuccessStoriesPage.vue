<script setup>
import { useSiteContent } from '../composables/useSiteContent'

const { content } = useSiteContent()
</script>

<template>
  <main id="top" class="page-main stories-page">
    <section class="page-hero">
      <div class="section-inner page-hero-inner">
        <span class="eyebrow">{{ content.evidence.eyebrow }}</span>
        <h1>{{ content.evidence.title }}</h1>
        <p class="page-lead">{{ content.evidence.intro }}</p>
      </div>
    </section>

    <section class="v2-section">
      <div class="section-inner">
        <header class="v2-section-head">
          <h2>{{ content.evidence.standardsTitle }}</h2>
        </header>

        <div class="evidence-list">
          <article v-for="item in content.evidence.items" :key="item.label" class="evidence-row">
            <span>{{ item.label }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>

        <div class="v2-actions section-bottom-actions">
          <a class="button" href="/#service-paths">{{ content.evidence.primaryCta }}</a>
          <a class="button button-secondary" href="/contact">{{ content.evidence.secondaryCta }}</a>
        </div>
      </div>
    </section>
  </main>
</template>
