<template>
  <section :id="section.anchorId || undefined" class="section" :class="sectionPaddingClasses">
    <div class="wrapper services">
      <div class="services__layout">
        <div class="services__copy">
          <div class="services__intro">
            <div v-if="section.servicesTitle?.length" class="services__title" :class="titleClass">
              <SanityContent :blocks="section.servicesTitle" />
            </div>
            <div v-if="section.servicesIntro?.length" class="services__description">
              <SanityContent :blocks="section.servicesIntro" />
            </div>
            <div v-if="links.length" class="services__actions">
              <a
                v-for="(link, index) in links"
                :key="link._key || link.linkTitle || index"
                :href="linkHref(link)"
                :class="isPhoneLink(link) ? 'services__phone' : ['button', buttonClass(link)]"
                @click="onMenuClick($event, linkHref(link))"
              >
                <template v-if="isPhoneLink(link)">
                  <svg
                    class="services__phone-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                  </svg>
                  {{ link.linkTitle?.trim() || telephoneDisplay }}
                </template>
                <template v-else>
                  {{ link.linkTitle }}
                </template>
              </a>
            </div>
          </div>

          <ul v-if="credentials.length" class="services__footer">
            <li
              v-for="(item, index) in credentials"
              :key="item.label"
              class="services__credential"
            >
              <div class="services__credential-icon" aria-hidden="true">
                <img
                  v-if="item.iconUrl"
                  :src="item.iconUrl"
                  alt=""
                  width="120"
                  height="120"
                >
                <svg
                  v-else
                  viewBox="0 0 120 120"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <template v-if="index === 0">
                    <path d="M60 14c-8 18-28 24-28 44 0 14 10 24 28 28 18-4 28-14 28-28 0-20-20-26-28-44Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M60 86v20M48 106h24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                    <path d="M42 38c6 8 12 10 18 10s12-2 18-10M38 52c8 10 16 12 22 12s14-2 22-12" fill="none" stroke="currentColor" stroke-width="1.2" />
                  </template>
                  <template v-else-if="index === 1">
                    <rect x="28" y="24" width="64" height="72" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M40 44h40M40 58h40M40 72h24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  </template>
                  <template v-else>
                    <path d="M60 24 92 44v32c0 18-14 30-32 36-18-6-32-18-32-36V44L60 24Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                    <path d="M48 62l8 8 16-18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </template>
                </svg>
              </div>
              <p class="services__credential-label">{{ item.label }}</p>
            </li>
          </ul>
        </div>

        <div class="services__media">
          <img
            v-if="imageSrc"
            class="services__image"
            :src="imageSrc"
            :alt="imageAlt"
          >
          <div v-else class="services__placeholder" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getPageOrUrlLinkUrl } from '~/utils/link'
import { resolveSanityAssetUrl } from '~/utils/sanity'

const DEFAULT_CREDENTIALS = [
  { label: 'Arborist' },
  { label: 'NPTC Qualified' },
  { label: 'Insured to £5m' },
]

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)
const { business, whatsappUrl } = useSiteSettings()
const { onMenuClick } = useMenuLinks()

const titleClass = computed(() => (
  props.section?.servicesTitleStyle === 'h1' ? 'h1' : 'h2'
))

const telephone = computed(() => business.value?.telephone?.trim() || '')
const telephoneHref = computed(() => {
  const digits = telephone.value.replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : ''
})
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})

const links = computed(() => (props.section?.servicesLinks || []).filter((link) => {
  if (isPhoneLink(link)) return Boolean(telephoneHref.value || link?.url || link?.linkTitle?.trim())
  return Boolean(link?.linkTitle?.trim())
}))

function isPhoneLink(link) {
  return link?.style === 'phone' || link?.type === 'phone'
}

function linkHref(link) {
  if (isPhoneLink(link)) {
    if (link?.url?.startsWith('tel:')) return link.url
    return telephoneHref.value || getPageOrUrlLinkUrl(link, whatsappUrl)
  }
  return getPageOrUrlLinkUrl(link, whatsappUrl)
}

function buttonClass(link) {
  const style = link?.style || (link?.type === 'whatsapp' ? 'whatsapp' : 'primary')
  if (style === 'secondary') return 'button--secondary'
  if (style === 'whatsapp') return 'button--whatsapp'
  if (style === 'tertiary') return 'button--tertiary'
  if (style === 'underline') return 'button--underline'
  return undefined
}

function normalizeCredential(item) {
  if (typeof item === 'string') {
    return {
      label: item,
      iconUrl: '',
    }
  }

  return {
    label: item?.label?.trim() || '',
    iconUrl: resolveSanityAssetUrl(item?.icon?.asset) || '',
  }
}

const credentials = computed(() => {
  const source = props.section?.servicesIdentifiers || []
  const items = source.length ? source : DEFAULT_CREDENTIALS
  return items
    .map(normalizeCredential)
    .filter((item) => item.label)
})

const imageSrc = computed(() => resolveSanityAssetUrl(props.section?.servicesImage?.asset) || '')
const imageAlt = computed(() => props.section?.servicesImage?.alt?.trim() || 'Tree surgery work')
</script>

<style scoped>
.services__layout {
  display: grid;
  gap: var(--gap-lg);
  align-items: stretch;
}

@media (min-width: 900px) {
  .services__layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.82fr);
    gap: clamp(32px, 4vw, 80px);
  }
}

.services__copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--section-module-gap);
  padding: 60px;
  padding-top: 40px;
  padding-bottom: 20px;
  min-height: 100%;
}

.services__intro {
  display: grid;
  gap: var(--gap-lg);
  max-width: 47rem;
}

.services__title {
  padding-top: 0;
}

.services__description {
  max-width: 32rem;
  color: var(--color-text);
}

.services__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  align-items: center;
  margin-top: 10px;
}

.services__phone {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
  color: inherit;
  text-decoration: none;
}

.services__phone-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  fill: currentColor;
}

.services__footer {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(20px, 4vw, 48px);
  list-style: none;
  margin-top: auto;
}

.services__credential {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 145px;
  gap: 15px;
}

.services__credential-icon {
  width: 145px;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--color-text);
}

.services__credential-icon img,
.services__credential-icon svg {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.services__credential-label {
  width: 100%;
  text-align: center;
  font-size: var(--text-body);
  line-height: var(--leading-sm);
}

.services__media {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
}

.services__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: 0;
}

.services__placeholder {
  width: 100%;
  height: 100%;
  border-radius: 0;
  background: var(--color-border);
}
</style>
