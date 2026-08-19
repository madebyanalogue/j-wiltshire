<template>
  <div class="sanity-content">
    <component
      v-for="(block, index) in renderedBlocks"
      :key="index"
      :is="block"
    />
  </div>
</template>

<script setup>
import { h, computed } from 'vue'
import { renderPortableTextChildren } from '~/utils/portableTextRender'

const props = defineProps({
  blocks: {
    type: Array,
    default: () => [],
  },
})

function getBlockTag(block) {
  if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(block.style)) return block.style
  if (block.style === 'blockquote') return 'blockquote'
  return 'p'
}

const renderedBlocks = computed(() => {
  return (props.blocks || [])
    .filter((block) => block?._type === 'block')
    .map((block, index) => {
      const tag = getBlockTag(block)
      return h(tag, { key: block._key || index, class: tag.startsWith('h') ? tag : undefined }, renderPortableTextChildren(block.children, {
        markDefs: block.markDefs,
      }))
    })
})
</script>
