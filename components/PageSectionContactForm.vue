<template>
  <section
    :id="section.anchorId || undefined"
    class="section section--modules"
    :class="sectionPaddingClasses"
  >
    <div class="wrapper">
      <div class="section-modules contact">
        <aside class="section-module section-module--square contact__aside">
          <div class="contact__intro">
            <div v-if="section.contactFormTitle?.length" class="h2 contact__title">
              <SanityContent :blocks="section.contactFormTitle" />
            </div>
            <p v-if="section.contactFormSubtitle" class="contact__lede">{{ section.contactFormSubtitle }}</p>
          </div>

          <ul v-if="telephone || email || whatsappUrl" class="contact__details">
            <li v-if="telephone">
              <a class="contact__detail" :href="`tel:${telephoneDigits}`">
                <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                <span>{{ telephoneDisplay }}</span>
              </a>
            </li>
            <li v-if="email">
              <a class="contact__detail" :href="`mailto:${email}`">
                <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span>{{ emailDisplay }}</span>
              </a>
            </li>
            <li v-if="whatsappUrl">
              <a
                class="contact__detail"
                :href="whatsappUrl"
                target="_blank"
                rel="noopener"
              >
                <svg class="contact__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  <path d="M12.04 2C6.58 2 2.15 6.41 2.15 11.85c0 1.88.5 3.71 1.44 5.32L2 22l4.98-1.3a9.86 9.86 0 004.99 1.27h.01c5.46 0 9.9-4.42 9.9-9.86C21.88 6.41 17.5 2 12.04 2zm0 17.98h-.01a8.18 8.18 0 01-4.16-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.15 8.15 0 01-1.25-4.35c0-4.51 3.69-8.18 8.22-8.18 2.2 0 4.26.85 5.81 2.4a8.12 8.12 0 012.4 5.79c0 4.51-3.69 8.19-8.22 8.19z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </li>
          </ul>
        </aside>

        <form
          class="section-module section-module--square contact__form"
          novalidate
          @submit.prevent="handleSubmit"
        >
          <div class="contact__honeypot" aria-hidden="true">
            <label>
              Website
              <input
                v-model="honeypot"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              >
            </label>
          </div>

          <div
            v-for="(row, rowIndex) in fieldRows"
            :key="`row-${rowIndex}`"
            class="contact__row"
          >
            <label v-for="field in row" :key="field.key" class="contact__field">
              <span>{{ field.label }}<em v-if="field.required">*</em></span>
              <textarea
                v-if="field.inputType === 'textarea'"
                :id="field.id"
                v-model="form[field.name]"
                :name="field.name"
                :autocomplete="field.autocomplete"
                :required="field.required"
                rows="6"
              />
              <input
                v-else
                :id="field.id"
                v-model="form[field.name]"
                :type="field.inputType"
                :name="field.name"
                :autocomplete="field.autocomplete"
                :required="field.required"
              >
            </label>
          </div>

          <button class="button button--submit contact__submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send message' }}
          </button>
          <p v-if="status === 'sent'" class="contact__success">Thanks — we will get back to you shortly.</p>
          <p v-if="errorMessage" class="contact__error">{{ errorMessage }}</p>
          <p v-if="section.contactFormShowRequiredFieldsNote" class="contact__note"><em>*</em> required fields</p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  groupContactFormFieldsIntoRows,
  resolveContactFormFields,
  validateContactFormValues,
} from '~/utils/contactFormFields'

const props = defineProps({
  section: { type: Object, required: true },
})

const sectionPaddingClasses = useSectionPaddingClasses(() => props.section)

const { business, whatsappUrl } = useSiteSettings()

const fieldRows = computed(() => groupContactFormFieldsIntoRows(props.section.contactFormFields))
const fields = computed(() => resolveContactFormFields(props.section.contactFormFields))
const form = reactive({})
const honeypot = ref('')
const startedAt = ref(0)
const isSubmitting = ref(false)
const status = ref('')
const errorMessage = ref('')

const telephone = computed(() => business.value?.telephone?.trim() || '')
const email = computed(() => business.value?.email?.trim() || '')
const emailDisplay = computed(() => email.value.toLowerCase())
const telephoneDigits = computed(() => telephone.value.replace(/[^\d+]/g, ''))
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})

onMounted(() => {
  startedAt.value = Date.now()
})

watchEffect(() => {
  for (const field of fields.value) {
    if (!(field.name in form)) form[field.name] = ''
  }
})

async function handleSubmit() {
  errorMessage.value = ''
  status.value = ''

  if (!startedAt.value) {
    startedAt.value = Date.now()
  }

  const validationError = validateContactFormValues(props.section.contactFormFields, form)
  if (validationError) {
    errorMessage.value = validationError
    return
  }

  isSubmitting.value = true
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        fields: props.section.contactFormFields,
        values: { ...form },
        website: honeypot.value,
        startedAt: startedAt.value,
      },
    })
    status.value = 'sent'
    for (const field of fields.value) form[field.name] = ''
    honeypot.value = ''
    startedAt.value = Date.now()
  } catch (error) {
    errorMessage.value = error?.data?.statusMessage
      || error?.statusMessage
      || 'Could not send the message. Please try again, or call 07534 984735.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.contact__aside {
  justify-content: space-between;
  overflow: auto;
}

@media (min-width: 900px) {
  .contact__aside {
    border-right: 1px solid #ddd;
  }
}

.contact__intro {
  display: grid;
  gap: 16px;
  max-width: 28rem;
}

.contact__lede {
  margin: 0;
  font-family: var(--font-ui);
  font-size: var(--body-size);
  line-height: var(--body-leading);
  color: var(--color-muted);
}

.contact__details {
  display: grid;
  gap: 18px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.contact__detail {
  display: inline-flex;
  align-items: center;
  gap: 17px;
  width: fit-content;
  font-family: var(--font-display);
  font-size: 21px;
  line-height: 1.3;
  font-weight: 400;
  letter-spacing: 0.02em;
  color: var(--color-earth);
  text-decoration: none;
}

.contact__detail:hover {
  opacity: 0.72;
}

.contact__icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.contact__form {
  position: relative;
  display: grid;
  align-content: center;
  gap: var(--form-gap);
  min-width: 0;
  overflow: auto;
}

.contact__row {
  display: grid;
  gap: 26px;
}

@media (min-width: 700px) {
  .contact__row {
    grid-template-columns: 1fr 1fr;
  }
}

.contact__field {
  display: grid;
  gap: 12px;
}

.contact__field span {
  font-family: var(--form-label-font);
  font-size: var(--form-label-size);
  line-height: var(--form-label-leading);
  font-weight: 400;
  color: var(--color-earth);
}

.contact__field input,
.contact__field textarea {
  width: 100%;
  border: 0;
  border-radius: 0;
  padding: var(--form-input-padding);
  background: var(--form-field-bg);
  color: var(--color-earth);
  font-family: var(--font-ui);
  font-size: var(--form-label-size);
  line-height: 1.4;
}

.contact__field input {
  height: var(--form-input-height);
}

.contact__field input:focus,
.contact__field textarea:focus {
  outline: 1px solid color-mix(in srgb, var(--color-earth) 28%, transparent);
  outline-offset: 0;
}

.contact__field:has(textarea) {
  grid-column: 1 / -1;
}

.contact__field textarea {
  min-height: 188px;
  padding-top: 18px;
  padding-bottom: 18px;
  resize: vertical;
}

.contact__submit {
  color: var(--color-highlight);
}

.contact__honeypot {
  position: absolute;
  left: -10000px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.contact__error {
  color: #8a1f1f;
}

.contact__success {
  color: var(--color-text);
  font-weight: 600;
}

.contact__note {
  font-family: var(--font-display);
  font-size: var(--form-label-size);
  line-height: var(--form-label-leading);
}

.contact__note em,
.contact__field em {
  font-style: normal;
  color: var(--color-muted);
}
</style>
