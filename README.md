# J Wiltshire Tree Care

Single-page Nuxt site for J Wiltshire Tree Care Ltd — local tree surgery and arborist services around Fairburn, North Yorkshire.

This folder is the GitHub repo: https://github.com/madebyanalogue/j-wiltshire.git

The Sanity Studio lives next to this folder as `j-wiltshire-studio` and is not part of this repository.

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

The homepage renders from built-in local SEO content until Sanity is connected.

## Contact form (Resend)

Enquiries are emailed with [Resend](https://resend.com) to **J-wiltshire@hotmail.co.uk** (hard-locked in the API).

1. Create a free Resend account and API key
2. Set `RESEND_API_KEY` in `.env` (and in Vercel/hosting env vars for production)
3. Keep `CONTACT_FORM_FROM_EMAIL=J Wiltshire Tree Care <onboarding@resend.dev>` until the site domain is verified in Resend

Spam protection:
- Hidden honeypot (bots that fill it get a fake success, no email sent)
- Minimum fill time + form expiry
- IP rate limit (3/hour)
- Link / keyword filters
- Production origin/referer check

## Sanity

Set `SANITY_PROJECT_ID` and `SANITY_DATASET` in `.env` to load pages, sections, site settings, favicon, and SEO from the studio.
