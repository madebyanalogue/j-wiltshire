const PADDING_CLASS = {
  none: 'none',
  small: 'sm',
  large: 'lg',
}

function paddingClass(value, edge) {
  const size = PADDING_CLASS[value] || PADDING_CLASS.large
  return `section--pad-${edge}-${size}`
}

function resolveSection(section) {
  if (typeof section === 'function') return section()
  return unref(section)
}

export function useSectionPaddingClasses(section) {
  return computed(() => {
    const source = resolveSection(section)
    return [
      paddingClass(source?.sectionPaddingTop || 'large', 'top'),
      paddingClass(source?.sectionPaddingBottom || 'large', 'bottom'),
    ]
  })
}
