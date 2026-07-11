<script setup>
import novochoiceLogo from '../assets/images/novochoice-logo.svg'
import { computed } from 'vue'
import { useSiteContent } from '../composables/useSiteContent'
import marketEntryJudgmentVisual from '../assets/images/editorial/market-entry-judgment.webp'
import firstEntryPlanVisual from '../assets/images/editorial/first-entry-plan.webp'
import nextBudgetDecisionVisual from '../assets/images/editorial/next-budget-decision.webp'

const { content } = useSiteContent()
const deliverableImages = [marketEntryJudgmentVisual, firstEntryPlanVisual, nextBudgetDecisionVisual]
const deliverableServiceGroups = computed(() => {
  const stages = content.value.services.stages
  return [
    stages[0]?.modules || [],
    [...(stages[1]?.modules || []), ...(stages[2]?.modules || [])],
    stages[3]?.modules || []
  ]
})

const heroTitleLines = computed(() => {
  const title = content.value.home.title

  if (!/[\u3400-\u9fff]/u.test(title)) return [title]

  const separatorIndex = Math.max(title.indexOf('，'), title.indexOf(','))
  if (separatorIndex < 0) return [title]

  const firstLine = title.slice(0, separatorIndex + 1)
  const remainder = title.slice(separatorIndex + 1)
  const entryIndex = remainder.search(/进入|進入/u)

  if (entryIndex <= 0) return [firstLine, remainder]

  return [firstLine, remainder.slice(0, entryIndex), remainder.slice(entryIndex)]
})
const mailHref = computed(() =>
  'mailto:' + content.value.common.email + '?subject=' + encodeURIComponent(content.value.contact.subject)
)
</script>

<template>
  <main id="top" class="page-main home-page">
    <section class="v2-hero">
      <video
        class="hero-background"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        aria-hidden="true"
      >
          <source src="/media/hero-background-2.mp4" type="video/mp4">
      </video>
      <div class="section-inner v2-hero-inner">
        <span class="eyebrow">{{ content.home.eyebrow }}</span>
        <h1 :aria-label="content.home.title">
          <span
            v-for="line in heroTitleLines"
            :key="line"
            aria-hidden="true"
          >{{ line }}</span>
        </h1>
        <p class="v2-hero-lead">{{ content.home.intro }}</p>
        <div class="v2-actions">
          <a class="button" href="/contact">{{ content.home.primaryCta }}</a>
          <a class="button button-secondary" href="#deliverables">{{ content.home.secondaryCta }}</a>
        </div>
      </div>
    </section>

    <section id="service-paths" class="v2-section">
      <div class="section-inner">
        <header class="v2-section-head">
          <span class="eyebrow">{{ content.home.pathEyebrow }}</span>
          <h2>{{ content.home.pathTitle }}</h2>
          <p>{{ content.home.pathIntro }}</p>
        </header>

        <div class="stage-list">
          <article
            v-for="stage in content.services.stages"
            :id="'service-' + stage.key"
            :key="stage.key"
            class="stage-row"
          >
            <span class="stage-num">{{ stage.number }}</span>
            <div class="stage-main">
              <span class="stage-label">{{ stage.label }}</span>
              <h3>{{ stage.decision }}</h3>
            </div>
          </article>
        </div>

      </div>
    </section>

    <section id="deliverables" class="v2-section v2-section-soft">
      <div class="section-inner">
        <header class="v2-section-head">
          <span class="eyebrow">{{ content.home.deliverablesEyebrow }}</span>
          <h2>{{ content.home.deliverablesTitle }}</h2>
          <p>{{ content.home.deliverablesIntro }}</p>
        </header>

        <div class="deliverable-list">
          <article v-for="(item, index) in content.home.deliverables" :key="item.label" class="deliverable-item">
            <h3>{{ item.title }}</h3>
            <nav class="deliverable-services" :aria-label="content.services.moduleLabel">
              <template v-for="module in deliverableServiceGroups[index]" :key="module.href">
                <a :href="module.href">
                  <span>{{ module.name }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  v-if="module.officialHref"
                  class="novochoice-official-link"
                  :href="module.officialHref"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img :src="novochoiceLogo" alt="">
                  <span>{{ module.officialLabel }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </template>
            </nav>
            <p>{{ item.body }}</p>
            <figure class="deliverable-visual">
              <img :src="deliverableImages[index]" :alt="item.title" loading="lazy">
            </figure>
          </article>
        </div>
      </div>
    </section>

    <section class="contact-band">
      <div class="section-inner contact-band-inner">
        <div class="contact-band-copy">
          <span class="eyebrow eyebrow-light">{{ content.nav.contact }}</span>
          <h2>{{ content.home.contactTitle }}</h2>
          <p>{{ content.home.contactBody }}</p>
        </div>
        <div class="contact-band-action">
          <a class="button button-light" :href="mailHref">{{ content.home.contactCta }}</a>
          <p>{{ content.home.contactNote }}</p>
        </div>
      </div>
    </section>
  </main>
</template>
