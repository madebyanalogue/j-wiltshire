export const PAGE_COLOR_OPTIONS = [
  { value: 'paper', label: 'Paper' },
  { value: 'white', label: 'White' },
]

export const PAGE_TEXT_COLOR_OPTIONS = [
  { value: 'text', label: 'Text' },
]

export const DEFAULT_PAGE_COLOR = 'paper'

export function resolvePageColor(value) {
  if (value === 'white') return 'white'
  return DEFAULT_PAGE_COLOR
}

export function pageBackgroundVar(value) {
  return resolvePageColor(value) === 'white'
    ? 'var(--color-white)'
    : 'var(--paper)'
}

export function resolvePageTextColor() {
  return 'text'
}

export function pageColorStyle(pageColor) {
  return `--background-color: ${pageBackgroundVar(pageColor)}; --text-color: var(--color-text)`
}

export function getPageColorHtmlAttrs(pageColor) {
  return {
    style: pageColorStyle(pageColor),
  }
}
