export const PAGE_COLOR_OPTIONS = [
  { value: 'paper', label: 'Paper' },
  { value: 'cream', label: 'Cream' },
  { value: 'canopy', label: 'Canopy' },
  { value: 'bark', label: 'Bark' },
  { value: 'leaf', label: 'Leaf' },
  { value: 'moss', label: 'Moss' },
]

export const PAGE_TEXT_COLOR_OPTIONS = [
  { value: 'canopy', label: 'Canopy' },
  { value: 'bark', label: 'Bark' },
  { value: 'paper', label: 'Paper' },
  { value: 'cream', label: 'Cream' },
]

export const DEFAULT_PAGE_COLOR = 'paper'
const PAGE_COLOR_VALUES = new Set(PAGE_COLOR_OPTIONS.map((option) => option.value))
const PAGE_TEXT_COLOR_VALUES = new Set(PAGE_TEXT_COLOR_OPTIONS.map((option) => option.value))
const DARK_PAGE_COLORS = new Set(['canopy', 'bark', 'leaf'])

export function resolvePageColor(color) {
  return PAGE_COLOR_VALUES.has(color) ? color : DEFAULT_PAGE_COLOR
}

export function pageBackgroundVar(color) {
  return `var(--${resolvePageColor(color)})`
}

function resolveAutoTextColor(backgroundColor) {
  return DARK_PAGE_COLORS.has(resolvePageColor(backgroundColor)) ? 'cream' : 'canopy'
}

export function resolvePageTextColor(textColor, backgroundColor) {
  if (textColor && PAGE_TEXT_COLOR_VALUES.has(textColor)) return textColor
  return resolveAutoTextColor(backgroundColor)
}

export function pageColorStyle(backgroundColor, textColor) {
  const backgroundKey = resolvePageColor(backgroundColor)
  const textKey = resolvePageTextColor(textColor, backgroundColor)
  return `--background-color: var(--${backgroundKey}); --text-color: var(--${textKey})`
}

export function getPageColorHtmlAttrs(backgroundColor, textColor) {
  return {
    style: pageColorStyle(backgroundColor, textColor),
  }
}
