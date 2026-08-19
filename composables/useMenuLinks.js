import { getPageOrUrlLinkUrl } from '~/utils/link'

export function isMenuDivider(item) {
  return item?.itemType === 'divider'
}

export function isMenuSpacer(item) {
  return item?.itemType === 'spacer'
}

export function scrollToHash(hash, { smooth = true } = {}) {
  if (!import.meta.client || !hash) return
  const id = hash.startsWith('#') ? hash.slice(1) : hash
  const element = document.getElementById(id)
  if (!element) return

  const headerHeight = Number.parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
    10,
  ) || 72

  const top = element.getBoundingClientRect().top + window.scrollY - headerHeight
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
}

export function useMenuLinks() {
  const route = useRoute()
  const { whatsappUrl } = useSiteSettings()

  function getMenuItemUrl(item) {
    if (isMenuDivider(item) || isMenuSpacer(item)) return '#'
    return getPageOrUrlLinkUrl(item?.link, whatsappUrl.value)
  }

  function isSamePageHref(href) {
    if (!href) return false
    if (href.startsWith('#')) return true
    const [path] = href.split('#')
    return path === '' || path === '/' || path === route.path
  }

  function onMenuClick(event, href) {
    if (!href) return
    if (href.includes('#')) {
      const hash = href.slice(href.indexOf('#'))
      if (isSamePageHref(href) || route.path === '/') {
        event.preventDefault()
        scrollToHash(hash)
      }
    }
  }

  return {
    getMenuItemUrl,
    isSamePageHref,
    onMenuClick,
    scrollToHash,
  }
}
