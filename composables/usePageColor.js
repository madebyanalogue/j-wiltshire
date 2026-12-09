import { getPageColorHtmlAttrs } from '~/utils/pageColors'

export function usePageColor(page) {
  const applied = useState('appliedPageColors', () => ({
    pageColor: 'white',
    pageTextColor: 'text',
  }))

  watchEffect(() => {
    const pageValue = unref(page)
    // Keep white until the page payload is available so SSR/first paint
    // never flashes the paper fallback.
    if (!pageValue) return
    applied.value = {
      pageColor: pageValue.pageColor || 'white',
      pageTextColor: pageValue.pageTextColor,
    }
  })
}

export function usePageColorHead() {
  const applied = useState('appliedPageColors', () => ({
    pageColor: 'white',
    pageTextColor: 'text',
  }))

  useHead(() => ({
    htmlAttrs: getPageColorHtmlAttrs(
      applied.value?.pageColor,
      applied.value?.pageTextColor,
    ),
  }))
}
