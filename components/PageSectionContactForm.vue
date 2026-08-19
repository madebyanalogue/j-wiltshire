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
      </div>

      <form class="contact__form" novalidate @submit.prevent="handleSubmit">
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
        <p v-if="errorMessage" class="contact__error">{{ errorMessage }}</p>
        <p v-if="section.contactFormShowRequiredFieldsNote" class="contact__note"><em>*</em> required fields</p>
        <div v-if="section.contactFormPrivacyNotice?.length" class="contact__privacy subdued">
          <SanityContent :blocks="section.contactFormPrivacyNotice" />
        </div>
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

const fieldRows = computed(() => groupContactFormFieldsIntoRows(props.section.contactFormFields))
const fields = computed(() => resolveContactFormFields(props.section.contactFormFields))
const form = reactive({})
const isSubmitting = ref(false)
const status = ref('')
const errorMessage = ref('')

const sectionStyle = computed(() => ({
  background: `var(--${props.section.contactFormBackgroundColor || 'cream'})`,
  color: `var(--${props.section.contactFormTextColor || 'canopy'})`,
}))

watchEffect(() => {
  for (const field of fields.value) {
    if (!(field.name in form)) form[field.name] = ''
  }
})

async function handleSubmit() {
  errorMessage.value = ''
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
      },
    })
    status.value = 'sent'
    for (const field of fields.value) form[field.name] = ''
  } catch (error) {
    errorMessage.value = error?.statusMessage || 'Could not send the message. Please try again.'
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

.contact__error {
  color: #8a1f1f;
}

.contact__note em,
.contact__field em {
  font-style: normal;
  color: var(--leaf);
}
</style>
