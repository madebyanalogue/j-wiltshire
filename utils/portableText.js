export function plainTextFromBlocks(blocks) {
  if (!Array.isArray(blocks)) return ''
  return blocks
    .map((block) => block.children?.map((child) => child.text).join('') || '')
    .join(' ')
    .trim()
}

export function textBlocks(text, key = 'block', style = 'normal') {
  if (!text) return []
  return String(text)
    .split('\n\n')
    .map((paragraph, index) => ({
      _type: 'block',
      _key: `${key}-${index}`,
      style,
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: `${key}-${index}-span`,
          text: paragraph,
          marks: [],
        },
      ],
    }))
}
