<template>
  <div class="ui">
    <header class="ui__header wrapper">
      <p class="h5">Design system</p>
      <h1 class="h1">UI</h1>
      <p class="ui__lede">
        Colour and type tokens for the rebuild. Heading styles are driven by CSS variables —
        change them in <code>main.css</code> and everything using <code>.h1</code>–<code>.h6</code> updates.
      </p>
    </header>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Colour</h2>
        <p class="ui__note">Brand palette and semantic aliases.</p>
      </div>
      <ul class="ui__swatches">
        <li v-for="swatch in colours" :key="swatch.token" class="ui__swatch">
          <div
            class="ui__chip"
            :style="{ background: `var(${swatch.token})` }"
            :class="{ 'ui__chip--border': swatch.border }"
          />
          <div class="ui__swatch-meta">
            <p class="ui__swatch-name">{{ swatch.name }}</p>
            <code>{{ swatch.token }}</code>
            <code>{{ swatch.value }}</code>
          </div>
        </li>
      </ul>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Fonts</h2>
        <p class="ui__note">Installed locally from the brand font folder.</p>
      </div>
      <div class="ui__fonts">
        <article class="ui__font-card">
          <p class="h5">Display</p>
          <p class="ui__font-sample ui__font-sample--display">HW Left Regular</p>
          <code>--font-display</code>
        </article>
        <article class="ui__font-card">
          <p class="h5">Mono</p>
          <p class="ui__font-sample ui__font-sample--mono">Geist Mono Regular</p>
          <p class="ui__font-sample ui__font-sample--mono-medium">Geist Mono Medium</p>
          <code>--font-mono</code>
        </article>
        <article class="ui__font-card">
          <p class="h5">UI / Body</p>
          <p class="ui__font-sample ui__font-sample--ui">SF Pro / system-ui</p>
          <code>--font-ui</code>
        </article>
      </div>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Typography</h2>
        <p class="ui__note">Live styles from heading variables. Specs list the token values.</p>
      </div>

      <div class="ui__type-live">
        <article v-for="style in typeStyles" :key="style.name" class="ui__type-row">
          <div class="ui__type-label">
            <p class="ui__type-name">{{ style.name }}</p>
            <code>{{ style.className }}</code>
          </div>
          <div class="ui__type-sample">
            <p :class="style.sampleClass">{{ style.sample }}</p>
          </div>
          <dl class="ui__type-meta">
            <div v-for="row in style.tokens" :key="row.token">
              <dt><code>{{ row.token }}</code></dt>
              <dd>{{ row.value }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Nav items</h2>
        <p class="ui__note">Same metrics as buttons.</p>
      </div>
      <nav class="ui__nav" aria-label="Sample">
        <a href="#top">Services</a>
        <a href="#top">Gallery</a>
        <a href="#top">Areas</a>
        <a href="#top">Contact</a>
      </nav>
      <dl class="ui__button-specs">
        <div v-for="row in navTokens" :key="row.token">
          <dt><code>{{ row.token }}</code></dt>
          <dd>{{ row.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Buttons</h2>
        <p class="ui__note">HW Left 17 / 37, tracking +10. Outline primary and sage filled variants.</p>
      </div>
      <div class="ui__buttons">
        <a class="button" href="#top">Request a Quote</a>
        <a class="button button--secondary" href="#top">Call for Emergency Assistance</a>
        <a class="button button--whatsapp" href="#top">WhatsApp</a>
        <a class="button button--tertiary" href="#top">Highlight</a>
        <a class="button button--ghost" href="#top">Ghost</a>
        <a class="button button--submit" href="#top">Send message</a>
        <a class="button button--underline" href="#top">See our work</a>
      </div>
      <dl class="ui__button-specs">
        <div v-for="row in buttonTokens" :key="row.token">
          <dt><code>{{ row.token }}</code></dt>
          <dd>{{ row.value }}</dd>
        </div>
      </dl>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Forms</h2>
        <p class="ui__note">Paper field fills, square corners, earth submit with highlight label.</p>
      </div>
      <form class="ui__form" @submit.prevent>
        <div class="ui__form-row">
          <label class="form-field">
            <span>First Name*</span>
            <input type="text" name="firstName" autocomplete="given-name">
          </label>
          <label class="form-field">
            <span>Last Name*</span>
            <input type="text" name="lastName" autocomplete="family-name">
          </label>
        </div>
        <div class="ui__form-row">
          <label class="form-field">
            <span>Email*</span>
            <input type="email" name="email" autocomplete="email">
          </label>
          <label class="form-field">
            <span>Telephone</span>
            <input type="tel" name="telephone" autocomplete="tel">
          </label>
        </div>
        <label class="form-field">
          <span>Message</span>
          <textarea name="message" rows="5" />
        </label>
        <button class="button button--submit" type="submit">Send message</button>
      </form>
    </section>

    <section class="ui__section wrapper">
      <div class="ui__section-head">
        <h2 class="h2">Surfaces</h2>
      </div>
      <div class="ui__surfaces">
        <div class="ui__surface ui__surface--paper">
          <p class="h5">Paper</p>
          <p class="h3">Default page ground</p>
        </div>
        <div class="ui__surface ui__surface--sage">
          <p class="h5">Sage</p>
          <p class="h3">Soft panels</p>
        </div>
        <div class="ui__surface ui__surface--forest">
          <p class="h5">Forest</p>
          <p class="h3">Dark sections</p>
        </div>
        <div class="ui__surface ui__surface--earth">
          <p class="h5">Earth</p>
          <p class="h3">Ink / text</p>
        </div>
        <div class="ui__surface ui__surface--highlight">
          <p class="h5">Highlight</p>
          <p class="h3">Accent / CTA</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const pageRobots = useState('pageRobots', () => '')
pageRobots.value = 'noindex, nofollow'

usePageSeo(ref({
  seoTitle: 'UI | J Wiltshire Tree Care',
  seoDescription: 'Internal design system reference for colours, fonts, and typography tokens.',
}))

const pageCanonicalPath = useState('pageCanonicalPath', () => '')
pageCanonicalPath.value = '/ui-kit'

onBeforeUnmount(() => {
  pageRobots.value = ''
  pageCanonicalPath.value = ''
})

const navTokens = [
  { token: '--nav-font', value: 'HW Left' },
  { token: '--nav-size', value: 'clamp(14px, 1vw, 17px)' },
  { token: '--nav-leading', value: '37px' },
  { token: '--nav-tracking', value: '0.01em' },
  { token: '--nav-transform', value: 'none' },
  { token: '--nav-weight', value: '400' },
]

const buttonTokens = [
  { token: '--button-font', value: 'HW Left' },
  { token: '--button-size', value: 'clamp(14px, 1vw, 17px)' },
  { token: '--button-leading', value: '1.5' },
  { token: '--button-tracking', value: '0.01em' },
  { token: '--button-transform', value: 'none' },
  { token: '--button-height', value: '52px' },
  { token: '--button-padding-top', value: '2px' },
  { token: '--button-radius', value: '0' },
]

const colours = [
  { name: 'Sage', token: '--color-sage', value: '#cbcda5' },
  { name: 'Forest', token: '--color-forest', value: '#243f2a' },
  { name: 'Paper', token: '--color-paper', value: '#f3eee8', border: true },
  { name: 'Highlight', token: '--color-highlight', value: '#f9ff90' },
  { name: 'Earth', token: '--color-earth', value: '#352b21' },
]

const typeStyles = [
  {
    name: 'H1',
    className: '.h1',
    sampleClass: 'h1',
    sample: 'Qualified tree surgery for gardens across Leeds, Harrogate, and North Yorkshire — careful work in the spaces other crews struggle with.',
    tokens: [
      { token: '--h1-font', value: 'HW Left' },
      { token: '--h1-size', value: 'calc(var(--unit) * 1.893)' },
      { token: '--h1-leading', value: '1.4' },
      { token: '--h1-tracking', value: '-0.005em' },
      { token: '--h1-transform', value: 'none' },
      { token: '--h1-weight', value: '400' },
    ],
  },
  {
    name: 'H2',
    className: '.h2',
    sampleClass: 'h2',
    sample: 'Tree surgery and hedge work, done properly — from a single prune in Headingley to hedge removal in Sherburn in Elmet.',
    tokens: [
      { token: '--h2-font', value: 'HW Left' },
      { token: '--h2-size', value: 'calc(var(--unit) * 1.602)' },
      { token: '--h2-leading', value: '1.5' },
      { token: '--h2-tracking', value: '-0.005em' },
      { token: '--h2-transform', value: 'none' },
      { token: '--h2-weight', value: '400' },
    ],
  },
  {
    name: 'H3',
    className: '.h3',
    sampleClass: 'h3',
    sample: 'Supporting title for section intros and feature callouts across the site.',
    tokens: [
      { token: '--h3-font', value: 'HW Left' },
      { token: '--h3-size', value: 'calc(var(--unit) * 1.311)' },
      { token: '--h3-leading', value: '1.4' },
      { token: '--h3-tracking', value: '0.01em' },
      { token: '--h3-transform', value: 'none' },
      { token: '--h3-weight', value: '400' },
    ],
  },
  {
    name: 'H4',
    className: '.h4',
    sampleClass: 'h4',
    sample: 'Emphasised supporting copy for intros, service descriptions, and short paragraphs that sit under a heading.',
    tokens: [
      { token: '--h4-font', value: 'Geist Mono' },
      { token: '--h4-size', value: 'calc(var(--unit) * 0.971)' },
      { token: '--h4-leading', value: '1.85' },
      { token: '--h4-tracking', value: '-0.01em' },
      { token: '--h4-transform', value: 'none' },
      { token: '--h4-weight', value: '400' },
    ],
  },
  {
    name: 'H5',
    className: '.h5',
    sampleClass: 'h5',
    sample: 'Section label for cards, panels, and small hierarchy cues across the layout.',
    tokens: [
      { token: '--h5-font', value: 'Geist Mono' },
      { token: '--h5-size', value: 'calc(var(--unit) * 0.825)' },
      { token: '--h5-leading', value: '1.4' },
      { token: '--h5-tracking', value: '0.14em' },
      { token: '--h5-transform', value: 'uppercase' },
      { token: '--h5-weight', value: '500' },
    ],
  },
  {
    name: 'H6',
    className: '.h6',
    sampleClass: 'h6',
    sample: 'Former body style in Geist Mono. Used for emphasised paragraphs and mono body blocks that need generous leading.',
    tokens: [
      { token: '--h6-font', value: 'Geist Mono' },
      { token: '--h6-size', value: 'calc(var(--unit) * 0.874)' },
      { token: '--h6-leading', value: '2' },
      { token: '--h6-tracking', value: '0' },
      { token: '--h6-transform', value: 'none' },
      { token: '--h6-weight', value: '400' },
    ],
  },
  {
    name: 'Body',
    className: 'body',
    sampleClass: 'ui__body',
    sample: 'Body copy in SF Pro / system-ui. Used for intros, descriptions, and long-form sections across the site. From a single prune in Headingley to hedge removal in Sherburn in Elmet, every job is treated carefully — with clear communication before any work starts.',
    tokens: [
      { token: '--body-font-family', value: 'SF Pro / system-ui' },
      { token: '--body-size', value: 'calc(var(--unit) * 0.874)' },
      { token: '--body-leading', value: '1.55' },
      { token: '--body-tracking', value: '0' },
      { token: '--body-transform', value: 'none' },
      { token: '--body-weight', value: '400' },
    ],
  },
]
</script>

<style scoped>
.ui {
  min-height: 100dvh;
  padding-top: calc(var(--header-height) + 56px);
  padding-bottom: 120px;
  background: var(--color-paper);
  color: var(--color-earth);
}

.ui__header {
  display: grid;
  gap: 20px;
  max-width: 820px;
  margin-bottom: 24px;
}

.ui__lede {
  max-width: 58ch;
  font-size: var(--text-body);
  line-height: var(--leading-body);
  color: var(--color-muted);
}

.ui__lede code,
.ui__note code,
.ui__spec code {
  font-family: var(--font-mono);
  font-size: 0.92em;
}

.ui__section {
  display: grid;
  gap: 28px;
  padding-top: 64px;
  padding-bottom: 64px;
  border-top: 1px solid var(--color-border);
}

.ui__section-head {
  display: grid;
  gap: 10px;
  max-width: 720px;
}

.ui__note {
  color: var(--color-muted);
  font-size: var(--text-md);
  line-height: var(--leading-md);
}

.ui__swatches {
  list-style: none;
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
}

.ui__swatch {
  display: grid;
  gap: 12px;
}

.ui__chip {
  aspect-ratio: 1.35 / 1;
  border-radius: 2px;
}

.ui__chip--border {
  border: 1px solid var(--color-border);
}

.ui__swatch-meta {
  display: grid;
  gap: 4px;
}

.ui__swatch-name {
  font-weight: 500;
}

.ui__swatch-meta code {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.ui__fonts {
  display: grid;
  gap: 16px;
}

@media (min-width: 800px) {
  .ui__fonts {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.ui__font-card {
  display: grid;
  gap: 14px;
  padding: 28px;
  background: color-mix(in srgb, var(--color-sage) 35%, var(--color-paper));
  border: 1px solid var(--color-border);
}

.ui__font-sample--display {
  font-family: var(--font-display);
  font-size: clamp(36px, 5vw, 56px);
  line-height: 1;
}

.ui__font-sample--mono {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: 22px;
}

.ui__font-sample--mono-medium {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 22px;
}

.ui__font-sample--ui {
  font-family: var(--font-ui);
  font-weight: 400;
  font-size: 22px;
}

.ui__form {
  display: grid;
  gap: var(--form-gap);
  max-width: 640px;
}

.ui__form-row {
  display: grid;
  gap: var(--form-gap);
}

@media (min-width: 700px) {
  .ui__form-row {
    grid-template-columns: 1fr 1fr;
  }
}

.ui__type-live {
  display: grid;
  gap: 28px;
}

.ui__type-row {
  display: grid;
  gap: 16px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 900px) {
  .ui__type-row {
    grid-template-columns: 120px minmax(0, 1fr) 240px;
    gap: 28px;
    align-items: start;
  }
}

.ui__type-label {
  display: grid;
  gap: 4px;
}

.ui__type-name {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 500;
}

.ui__type-label code,
.ui__type-meta code {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.ui__type-sample {
  min-width: 0;
}

.ui__body {
  max-width: 42rem;
  font-family: var(--body-font-family);
  font-size: var(--body-size);
  font-weight: var(--body-weight);
  line-height: var(--body-leading);
  letter-spacing: var(--body-tracking);
  text-transform: var(--body-transform);
}

.ui__type-meta {
  display: grid;
  gap: 6px;
}

.ui__type-meta div {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  font-size: var(--text-xs);
}

.ui__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 36px;
  align-items: center;
}

.ui__nav a {
  font-family: var(--nav-font);
  font-size: var(--nav-size);
  font-weight: var(--nav-weight);
  line-height: var(--nav-leading);
  letter-spacing: var(--nav-tracking);
  text-transform: var(--nav-transform);
}

.ui__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
}

.ui__button-specs {
  display: grid;
  gap: 8px;
  max-width: 420px;
  padding: 18px 20px;
  background: var(--color-white);
  border: 1px solid var(--color-border);
}

.ui__button-specs div {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  font-size: var(--text-xs);
}

.ui__button-specs dt code {
  color: var(--color-muted);
}

.ui__surfaces {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
}

.ui__surface {
  display: grid;
  gap: 12px;
  min-height: 160px;
  padding: 22px;
  border: 1px solid var(--color-border);
}

.ui__surface--paper { background: var(--color-paper); }
.ui__surface--sage { background: var(--color-sage); }
.ui__surface--forest {
  background: var(--color-forest);
  color: var(--color-paper);
  border-color: transparent;
}
.ui__surface--earth {
  background: var(--color-earth);
  color: var(--color-paper);
  border-color: transparent;
}
.ui__surface--highlight { background: var(--color-highlight); }

.ui__surface--forest .h5,
.ui__surface--forest .h3,
.ui__surface--earth .h5,
.ui__surface--earth .h3 {
  color: inherit;
}
</style>
