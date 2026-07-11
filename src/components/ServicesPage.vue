<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { useSiteContent } from '../composables/useSiteContent'
import { serviceRouteMap, useServiceData } from '../composables/useSiteData'
import novochoiceHero from '../assets/images/service-heroes/novochoice.webp'
import goHero from '../assets/images/service-heroes/go.webp'
import emergingMediaHero from '../assets/images/service-heroes/emerging-media.webp'
import localizationHero from '../assets/images/service-heroes/localization.webp'
import mmmHero from '../assets/images/service-heroes/mmm.webp'

const props = defineProps({
  routePath: { type: String, required: true }
})

const { t } = useLanguage()
const { content } = useSiteContent()
const { activeServicePageForKey, servicePageRelated } = useServiceData(t)

const activeKey = computed(() => serviceRouteMap[props.routePath] || '')
const activeService = computed(() => activeServicePageForKey(activeKey.value))
const presentation = computed(() => content.value.services.presentations[activeKey.value] || {})
const serviceHeroImages = {
  novochoice: novochoiceHero,
  go: goHero,
  emergingMedia: emergingMediaHero,
  localization: localizationHero,
  mmm: mmmHero
}
const heroStyle = computed(() => {
  const image = serviceHeroImages[activeKey.value]
  return image ? { '--service-hero-image': `url(${image})` } : {}
})
const relatedPages = computed(() => servicePageRelated(activeKey.value).slice(0, 3))
const mailHref = computed(() => {
  const serviceName = activeService.value?.shortTitle || content.value.services.eyebrow
  const subject = content.value.contact.subject + ': ' + serviceName
  return 'mailto:' + content.value.common.email + '?subject=' + encodeURIComponent(subject)
})
</script>

<template>
  <main id="top" class="page-main services-page">
    <template v-if="!activeService">
      <section class="page-hero">
        <div class="section-inner page-hero-inner">
          <span class="eyebrow">{{ content.services.eyebrow }}</span>
          <h1>{{ content.services.title }}</h1>
          <p class="page-lead">{{ content.services.intro }}</p>
        </div>
      </section>

      <section class="v2-section service-path-section">
        <div class="section-inner service-path-list">
          <article
            v-for="stage in content.services.stages"
            :id="stage.key"
            :key="stage.key"
            class="service-stage"
          >
            <div class="service-stage-index">
              <span>{{ stage.number }}</span>
              <strong>{{ stage.label }}</strong>
            </div>

            <div class="service-stage-copy">
              <h2>{{ stage.title }}</h2>
              <p>{{ stage.body }}</p>

              <dl class="service-stage-facts">
                <div>
                  <dt>{{ content.services.decisionLabel }}</dt>
                  <dd>{{ stage.decision }}</dd>
                </div>
                <div>
                  <dt>{{ content.services.outputLabel }}</dt>
                  <dd>{{ stage.output }}</dd>
                </div>
              </dl>
            </div>

            <div class="service-stage-modules">
              <span>{{ content.services.moduleLabel }}</span>
              <a v-for="module in stage.modules" :key="module.href" :href="module.href">
                <strong class="no-break">{{ module.name }}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section class="contact-band contact-band-compact">
        <div class="section-inner contact-band-inner">
          <div class="contact-band-copy">
            <h2>{{ content.services.startTitle }}</h2>
            <p>{{ content.services.startBody }}</p>
          </div>
          <div class="contact-band-action">
            <a class="button button-light" href="/contact">{{ content.services.startCta }}</a>
          </div>
        </div>
      </section>
    </template>

    <template v-else>
      <section class="page-hero detail-hero" :style="heroStyle">
        <div class="section-inner page-hero-inner">
          <a class="detail-breadcrumb" href="/#service-paths">{{ content.services.detail.overview }}</a>
          <div class="detail-stage-line">
            <span>{{ content.services.detail.stageLabel }}</span>
            <strong>{{ presentation.stage }}</strong>
          </div>
          <h1>{{ presentation.title }}</h1>
          <p class="page-lead">{{ presentation.body }}</p>
          <div class="v2-actions">
            <a class="button" :href="mailHref">{{ content.common.discuss }}</a>
            <a class="button button-secondary" href="/#service-paths">{{ content.common.backToServices }}</a>
          </div>
        </div>
      </section>

      <section v-if="activeService.highlights?.length" class="service-highlight-strip">
        <div class="section-inner service-highlight-list">
          <span v-for="item in activeService.highlights.slice(0, 3)" :key="item">{{ item }}</span>
        </div>
      </section>

      <section class="detail-section">
        <div class="section-inner detail-grid">
          <header class="detail-heading">
            <span class="eyebrow">{{ activeService.shortTitle }}</span>
            <h2>{{ content.services.detail.deliverablesTitle }}</h2>
          </header>
          <ol class="deliverable-list-large">
            <li v-for="(item, index) in activeService.deliverables" :key="item">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <p>{{ item }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section v-if="activeService.steps?.length" class="detail-section detail-section-soft">
        <div class="section-inner detail-grid">
          <header class="detail-heading">
            <span class="eyebrow">{{ activeService.shortTitle }}</span>
            <h2>{{ content.services.detail.processTitle }}</h2>
          </header>
          <div class="process-list">
            <article v-for="(step, index) in activeService.steps" :key="step.title" class="process-step">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.body }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section v-if="activeService.fitWhen" class="detail-section">
        <div class="section-inner">
          <header class="v2-section-head">
            <span class="eyebrow">{{ activeService.shortTitle }}</span>
            <h2>{{ content.services.detail.fitTitle }}</h2>
          </header>
          <div class="fit-grid">
            <article class="fit-panel">
              <h3>{{ activeService.fitWhen.yesTitle || content.services.detail.fitTitle }}</h3>
              <ul>
                <li v-for="item in activeService.fitWhen.yes?.slice(0, 4)" :key="item">{{ item }}</li>
              </ul>
            </article>
            <article class="fit-panel fit-panel-muted">
              <h3>{{ activeService.fitWhen.noTitle || content.services.detail.noFitTitle }}</h3>
              <ul>
                <li v-for="item in activeService.fitWhen.no?.slice(0, 4)" :key="item">{{ item }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section v-if="activeService.faq?.length" class="detail-section detail-section-soft">
        <div class="section-inner detail-grid">
          <header class="detail-heading">
            <span class="eyebrow">{{ activeService.shortTitle }}</span>
            <h2>{{ content.services.detail.faqTitle }}</h2>
          </header>
          <div class="faq-list">
            <details v-for="item in activeService.faq.slice(0, 3)" :key="item.q">
              <summary>{{ item.q }}</summary>
              <p>{{ item.a }}</p>
            </details>
          </div>
        </div>
      </section>

      <section v-if="relatedPages.length" class="detail-section">
        <div class="section-inner">
          <header class="v2-section-head">
            <h2>{{ content.services.detail.relatedTitle }}</h2>
          </header>
          <div class="related-list">
            <a v-for="entry in relatedPages" :key="entry.key" :href="entry.href">
              <strong class="no-break">{{ entry.shortTitle }}</strong>
              <span>{{ entry.cardBody }}</span>
              <i aria-hidden="true">↗</i>
            </a>
          </div>
        </div>
      </section>

      <section class="contact-band contact-band-compact service-contact-band" :style="heroStyle">
        <div class="section-inner contact-band-inner">
          <div class="contact-band-copy">
            <h2>{{ content.services.detail.contactTitle }}</h2>
            <p>{{ content.services.detail.contactBody }}</p>
          </div>
          <div class="contact-band-action">
            <a class="button button-light" :href="mailHref">{{ content.services.detail.contactCta }}</a>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>
