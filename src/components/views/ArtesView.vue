<template>
  <div class="arts-view">
    <div class="gallery-container">
      <MediaGallery :items="artItems" @select="handleSelect" />
    </div>
  </div>
</template>

<script setup>
/**
 * @file        ArtsView.vue
 * @brief       Arts gallery view displaying images from @/assets/img/artes/
 * @displayName Arts
 */

import { computed, onMounted, ref, watch } from 'vue'
import MediaGallery from '@/components/reusables/mansory_gallery.vue'

defineOptions({
  name: 'ArtsView'
})

const emit = defineEmits(['select'])

const props = defineProps({
  items: {
    type: Array,
    default: null
  }
})

// Lazy glob: does NOT eagerly import every file up front
const artLoaders = import.meta.glob(
  '@/assets/img/artes/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP,GIF,SVG}',
  {
    import: 'default'
  }
)

function formatTitleFromPath(path) {
  const fileName = path.split('/').pop() || ''
  return fileName.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
}

const resolvedGlobItems = ref([])

async function loadArtItems() {
  const entries = Object.entries(artLoaders).sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB)
  )

  // Resolve URLs in small batches so main thread isn't flooded at once
  const batchSize = 6
  const collected = []

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize)
    const batchResults = await Promise.all(
      batch.map(async ([path, loader]) => {
        const src = await loader()
        const label = formatTitleFromPath(path)
        return {
          type: 'image',
          src,
          alt: label,
          caption: label
        }
      })
    )
    collected.push(...batchResults)
    resolvedGlobItems.value = [...collected]
  }
}

const artItems = computed(() => props.items ?? resolvedGlobItems.value)

function handleSelect(item) {
  emit('select', item)
}

watch(
  () => props.items,
  (newItems) => {
    if (!newItems && resolvedGlobItems.value.length === 0) {
      loadArtItems()
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (!props.items && resolvedGlobItems.value.length === 0) {
    loadArtItems()
  }
})
</script>

<style scoped>
.arts-view {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

.gallery-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(16px, 3vw, 36px) clamp(12px, 3vw, 24px);
  box-sizing: border-box;
}
</style>

<style scoped>
.arts-view {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

.gallery-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(16px, 3vw, 36px) clamp(12px, 3vw, 24px);
  box-sizing: border-box;
}
</style>