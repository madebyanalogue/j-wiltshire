import { getPageColorHtmlAttrs } from '~/utils/pageColors'

export function usePageColor(page) {
  const applied = useState('appliedPageColors', () => null)

  watchEffect(() => {
    const pageValue = unref(page)
    applied.value = {
      pageColor: pageValue?.pageColor,
      pageTextColor: pageValue?.pageTextColor,
    }
  })
}

export function usePageColorHead() {
  const applied = useState('appliedPageColors', () => null)

  useHead(() => ({
    htmlAttrs: getPageColorHtmlAttrs(
      applied.value?.pageColor,
      applied.value?.pageTextColor,
    ),
  }))
}
