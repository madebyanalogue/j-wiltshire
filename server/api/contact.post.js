import { Resend } from 'resend'
import {
  buildContactFormSubmission,
  getContactFormReplyToEmail,
  getContactFormSubjectName,
  validateContactFormValues,
} from '~/utils/contactFormFields'
import { assertContactFormNotSpam, getClientIp } from '~/server/utils/contactSpam'

/** Hard destination — website enquiries always go here. */
const CONTACT_TO_EMAIL = 'J-wiltshire@hotmail.co.uk'

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const fields = Array.isArray(body?.fields) ? body.fields : []
  const values = body?.values && typeof body.values === 'object' ? body.values : {}
  const config = useRuntimeConfig()

  const spamResult = assertContactFormNotSpam({
    honeypot: body?.website,
    startedAt: body?.startedAt,
    values,
    ip: getClientIp(event),
    origin: getHeader(event, 'origin'),
    referer: getHeader(event, 'referer'),
    siteUrl: config.public?.siteUrl || process.env.NUXT_SITE_URL,
  })

  // Pretend success so bots stop retrying.
  if (spamResult.silent) {
    return { success: true }
  }

  if (spamResult.error) {
    throw createError({
      statusCode: 400,
      statusMessage: spamResult.error,
    })
  }

  const validationError = validateContactFormValues(fields, values)
  if (validationError) {
    throw createError({
      statusCode: 400,
      statusMessage: validationError,
    })
  }

  if (!config.resendApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Contact form email is not configured (missing RESEND_API_KEY).',
    })
  }

  const fromEmail = config.contactFormFromEmail
    || 'J Wiltshire Tree Care <onboarding@resend.dev>'

  const submissionFields = buildContactFormSubmission(fields, values)
    .filter((field) => field.value)

  if (!submissionFields.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please fill in at least one field.',
    })
  }

  const resend = new Resend(config.resendApiKey)
  const subjectName = getContactFormSubjectName(submissionFields)
  const replyTo = getContactFormReplyToEmail(submissionFields)

  const htmlFields = submissionFields
    .map((field) => {
      const isMultiline = field.fieldType === 'message' || field.fieldType === 'customTextarea'
      const value = isMultiline
        ? `<p>${escapeHtml(field.value).replace(/\n/g, '<br>')}</p>`
        : escapeHtml(field.value)
      return `<p><strong>${escapeHtml(field.label)}:</strong> ${value}</p>`
    })
    .join('')

  const textFields = submissionFields
    .map((field) => {
      const isMultiline = field.fieldType === 'message' || field.fieldType === 'customTextarea'
      return isMultiline ? `${field.label}:\n${field.value}` : `${field.label}: ${field.value}`
    })
    .join('\n')

  const emailPayload = {
    from: fromEmail,
    to: CONTACT_TO_EMAIL,
    subject: `J Wiltshire Tree Care enquiry: ${subjectName}`,
    html: `
      <h2>New website enquiry</h2>
      ${htmlFields}
      <hr>
      <p style="color:#666;font-size:12px">Sent via jwiltshiretreecare.co.uk contact form</p>
    `,
    text: [
      'New website enquiry',
      '',
      textFields,
      '',
      'Sent via jwiltshiretreecare.co.uk contact form',
    ].join('\n'),
  }

  if (replyTo) emailPayload.replyTo = replyTo

  const { error } = await resend.emails.send(emailPayload)
  if (error) {
    console.error('Resend error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to send message. Please try again, or call 07534 984735.',
    })
  }

  return { success: true }
})
