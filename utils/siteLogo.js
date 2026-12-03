import defaultLogoSvg from '~/assets/logo.svg?raw'

const UNSAFE_SVG_PATTERN = /<script[\s\S]*?>[\s\S]*?<\/script>|on\w+\s*=|javascript:/gi

export function normalizeLogoSvg(input) {
  if (!input?.trim()) return ''

  let svg = input.trim().replace(UNSAFE_SVG_PATTERN, '')

  if (!svg.startsWith('<svg')) {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">${svg}</svg>`
  }

  return svg
    .replace(/\sfill="(?!currentColor|none)[^"]*"/gi, ' fill="currentColor"')
    .replace(/\sstroke="(?!currentColor|none)[^"]*"/gi, ' stroke="currentColor"')
}

export const DEFAULT_LOGO_SVG = defaultLogoSvg.trim()
