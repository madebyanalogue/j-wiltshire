import { getPageOrUrlLinkUrl } from '~/utils/link'

export function isMenuDivider(item) {
  return item?.itemType === 'divider'
}

export function isMenuSpacer(item) {
  return item?.itemType === 'spacer'
}

export function scrollToHash(hash, { smooth = true } = {}) {
  if (!import.meta.client || !hash) return false
  const id = hash.startsWith('#') ? hash.slice(1) : hash
  const element = document.getElementById(id)
  if (!element) return false

  const headerHeight = Number.parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
    10,
  ) || 72

  const top = element.getBoundingClientRect().top + window.scrollY - headerHeight
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
  return true
}

function hrefPath(href) {
  if (!href) return ''
  if (href.startsWith('#')) return ''
  return href.slice(0, href.indexOf('#')) || '/'
}

export function useMenuLinks() {
  const route = useRoute()
  const router = useRouter()
  const { whatsappUrl } = useSiteSettings()

  function getMenuItemUrl(item) {
    if (isMenuDivider(item) || isMenuSpacer(item)) return '#'
    return getPageOrUrlLinkUrl(item?.link, whatsappUrl.value)
  }

  function isSamePageHref(href) {
    if (!href) return false
    if (href.startsWith('#')) return true
    const path = hrefPath(href)
    return path === route.path || (path === '/' && route.path === '/')
  }

  async function onMenuClick(event, href) {
    if (!href?.includes('#')) return

    const hash = href.slice(href.indexOf('#'))
    const path = hrefPath(href) || '/'

    // Already on the target page — smooth-scroll to the section.
    if (route.path === path) {
      event.preventDefault()
      scrollToHash(hash)
      if (route.hash !== hash) {
        history.replaceState(null, '', `${path}${hash}`)
      }
      return
    }

    // Coming from another page — go home (or the linked path), then scroll.
    event.preventDefault()
    await router.push({ path, hash })
    await nextTick()
    requestAnimationFrame(() => {
      scrollToHash(hash, { smooth: false })
      // Retry once in case the section mounts after navigation.
      setTimeout(() => scrollToHash(hash, { smooth: false }), 80)
    })
  }

  return {
    getMenuItemUrl,
    isSamePageHref,
    onMenuClick,
    scrollToHash,
  }
}
