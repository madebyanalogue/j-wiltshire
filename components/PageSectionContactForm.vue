<template>
  <section
    :id="section.anchorId || 'contact-form'"
    class="section"
    :style="sectionStyle"
  >
    <div class="wrapper contact">
      <div class="contact__header">
        <div v-if="section.contactFormTitle?.length" class="h2">
          <SanityContent :blocks="section.contactFormTitle" />
        </div>
        <p v-if="section.contactFormSubtitle" class="subdued">{{ section.contactFormSubtitle }}</p>
        <div v-if="telephone || email" class="contact__details">
          <a v-if="telephone" class="contact__detail" :href="`tel:${telephoneDigits}`">{{ telephoneDisplay }}</a>
          <a v-if="email" class="contact__detail" :href="`mailto:${email}`">{{ email }}</a>
        </div>
      </div>

      <form class="contact__form" novalidate @submit.prevent="handleSubmit">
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
              rows="5"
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

        <button class="button" type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send message' }}
        </button>
        <p v-if="status === 'sent'" class="contact__success">Thanks — we will get back to you shortly.</p>
        <p v-if="errorMessage" class="contact__error">{{ errorMessage }}</p>
        <p v-if="section.contactFormShowRequiredFieldsNote" class="contact__note"><em>*</em> required fields</p>
      </form>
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

const { business } = useSiteSettings()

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
const telephoneDigits = computed(() => telephone.value.replace(/[^\d+]/g, ''))
const telephoneDisplay = computed(() => {
  const digits = telephone.value.replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('07')) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return telephone.value
})

const sectionStyle = computed(() => ({
  background: `var(--${props.section.contactFormBackgroundColor || 'cream'})`,
  color: `var(--${props.section.contactFormTextColor || 'canopy'})`,
}))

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
.contact {
  display: grid;
  gap: 28px;
  max-width: 760px;
}

.contact__header,
.contact__form {
  display: grid;
  gap: 14px;
}

.contact__details {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.contact__detail {
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.contact__row {
  display: grid;
  gap: 12px;
}

@media (min-width: 700px) {
  .contact__row {
    grid-template-columns: 1fr 1fr;
  }
}

.contact__field {
  display: grid;
  gap: 6px;
}

.contact__field span {
  font-size: 0.88rem;
  font-weight: 600;
}

.contact__field input,
.contact__field textarea {
  width: 100%;
  border: 1px solid var(--border-colour);
  border-radius: 12px;
  padding: 12px 14px;
  background: var(--paper);
}

.contact__field:has(textarea) {
  grid-column: 1 / -1;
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
  color: var(--leaf);
  font-weight: 600;
}

.contact__note em,
.contact__field em {
  font-style: normal;
  color: var(--leaf);
}
</style>
