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
 * @brief       Arts gallery view displaying every image inside @/assets/img/artes/
 * @displayName Arts
 */

import { computed } from 'vue'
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

/**
 * Eagerly loads all images from @/assets/img/artes/ (case-insensitive extensions).
 */
const artModules = import.meta.glob(
  '@/assets/img/artes/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP,GIF,SVG}',
  {
    eager: true,
    import: 'default'
  }
)

function formatTitleFromPath(path) {
  const fileName = path.split('/').pop() || ''
  return fileName.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
}

const globArtItems = Object.entries(artModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([path, src]) => {
    const label = formatTitleFromPath(path)
    return {
      type: 'image',
      src,
      alt: label,
      caption: label
    }
  })

const artItems = computed(() => props.items ?? globArtItems)

function handleSelect(item) {
  emit('select', item)
}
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