<script setup>
import { useSiteContent } from '../composables/useSiteContent'

const { content } = useSiteContent()
</script>

<template>
  <main id="top" class="page-main company-page">
    <section class="page-hero">
      <div class="section-inner page-hero-inner">
        <span class="eyebrow">{{ content.company.eyebrow }}</span>
        <h1>{{ content.company.title }}</h1>
        <p class="page-lead">{{ content.company.intro }}</p>
        <div class="v2-actions">
          <a class="button" href="/contact">{{ content.company.contactCta }}</a>
        </div>
      </div>
    </section>

    <section class="v2-section">
      <div class="section-inner">
        <header class="v2-section-head">
          <span class="eyebrow">{{ content.company.modelEyebrow }}</span>
          <h2>{{ content.company.modelTitle }}</h2>
        </header>

        <div class="company-model">
          <article v-for="item in content.company.model" :key="item.label" class="model-row">
            <span>{{ item.label }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="v2-section v2-section-soft">
      <div class="section-inner">
        <header class="v2-section-head">
          <span class="eyebrow">{{ content.company.rolesEyebrow }}</span>
          <h2>{{ content.company.rolesTitle }}</h2>
        </header>

        <div class="role-list">
          <article v-for="(role, index) in content.company.roles" :key="role.label" class="role-row">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ role.label }}</h3>
            <p>{{ role.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="v2-section">
      <div class="section-inner boundary-layout">
        <header class="v2-section-head">
          <span class="eyebrow">{{ content.company.boundariesEyebrow }}</span>
          <h2>{{ content.company.boundariesTitle }}</h2>
          <p>{{ content.company.boundariesIntro }}</p>
        </header>

        <ol class="boundary-list">
          <li v-for="item in content.company.boundaries" :key="item">{{ item }}</li>
        </ol>
      </div>
    </section>

    <section class="contact-band contact-band-compact">
      <div class="section-inner contact-band-inner">
        <div class="contact-band-copy">
          <h2>{{ content.home.contactTitle }}</h2>
          <p>{{ content.home.contactBody }}</p>
        </div>
        <div class="contact-band-action">
          <a class="button button-light" href="/contact">{{ content.company.contactCta }}</a>
        </div>
      </div>
    </section>
  </main>
</template>
