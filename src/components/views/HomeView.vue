<template>
  <ScrollingPngBackground
    :src="bgPatternPng"
    direction="down-left"
    :speed="40"
    :tile-size="200"
    :paused="isGifPaused || !animationsEnabled"
    class="view-wrapper"
  >
    <div class="main-content">
      <div class="home-hbox">
        <div class="left-gif-slot">
          <img
            v-if="activeLeftSrc"
            :src="activeLeftSrc"
            alt=""
            class="left-gif"
            draggable="false"
            decoding="async"
          />
        </div>

        <div class="right-menu-slot">
          <AngledGifMenu
            :items="activeMenuItems"
            :item-width="280"
            item-height="auto"
            :item-max-height="140"
            :item-cursor-src="isGifPaused ? '' : menuImg('moe.gif')"
            :item-cursor-size="250"
            :item-cursor-gap="-50"
            item-cursor-side="left"
            @select="handleMenuSelect"
          />
        </div>
      </div>
    </div>
  </ScrollingPngBackground>
</template>

<script setup>
/**
 * @file        HomeView.vue
 * @brief       The primary home page view component containing a scrolling PNG background, a left-side GIF, and the main angled menu on the right.
 * @displayName Home View
 */

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useAnimations } from '@/composables/reduced_motion_check'
import ScrollingPngBackground from '@/components/reusables/scrolling_png_background.vue'
import AngledGifMenu from '@/components/reusables/gif_buttons_vbox.vue'

const { t } = useI18n()
const { animationsEnabled } = useAnimations()

const isGifPaused = ref(false)
let resumeTimer = null

/**
 * Temporarily pauses animated GIFs while viewport or zoom changes, then resumes after a short delay.
 * @param {number} [delayMs=400] - Delay in milliseconds before re-enabling GIFs.
 * @returns {void}
 */
function pauseGifsTemporarily(delayMs = 400) {
  isGifPaused.value = true
  if (resumeTimer) {
    window.clearTimeout(resumeTimer)
  }
  resumeTimer = window.setTimeout(() => {
    isGifPaused.value = false
    resumeTimer = null
  }, delayMs)
}

/**
 * Named resize handler so event cleanup removes the exact listener.
 * @returns {void}
 */
function handleResize() {
  pauseGifsTemporarily(400)
}

/**
 * Glob import for menu button static and GIF assets.
 */
const menuImagesGlob = import.meta.glob('@/assets/img/menu/*.{png,jpg,jpeg,svg,webp,gif}', {
  eager: true,
  import: 'default'
})

/**
 * Resolves a menu asset filename to its Vite-bundled URL from `menuImagesGlob`.
 * @param {string} filename - Target file name inside `@/assets/img/menu/`.
 * @returns {string} Resolved asset URL, or an empty string if not found.
 */
function menuImg(filename) {
  const entry = Object.entries(menuImagesGlob).find(([path]) => path.endsWith(`/${filename}`))
  return entry ? entry[1] : ''
}

const bgPatternPng = menuImg('BG_Pattern.png')
const leftGifSrc = menuImg('hank.gif')
const leftStaticSrc = menuImg('hank_1.png') || leftGifSrc

/**
 * Active left slot source, falling back to a static image while GIFs are paused.
 * @returns {string} Image URL for the left slot.
 */
const activeLeftSrc = computed(() => (isGifPaused.value ? leftStaticSrc : leftGifSrc))

/**
 * Menu entries with GIFs cleared while paused so hidden/hover GIFs stop animating.
 * @returns {Array<Object>} Menu items for `AngledGifMenu`.
 */
const activeMenuItems = computed(() =>
  menuItems.map((item) => ({
    ...item,
    bgGifSrc: isGifPaused.value ? '' : item.bgGifSrc,
    textGifSrc: isGifPaused.value ? '' : item.textGifSrc,
  }))
)

const menuItems = [
  {
    id           : 'trabalhos',
    label        : 'Trabalhos',
    bgStaticSrc  : menuImg('frame_1.png'),
    bgGifSrc     : menuImg('frame.gif'),
    textStaticSrc: menuImg('trabalhos.gif'),
    textGifSrc   : menuImg('trabalhos_1.gif'),
    angle        : -22.5,
    cursorAngle  : 0,
    cursorOffsetY: 60,
    pointer      : true,
    to           : '/trabalhos',
  },
  {
    id           : 'artes',
    label        : 'Artes',
    bgStaticSrc  : menuImg('frame_1.png'),
    bgGifSrc     : menuImg('frame.gif'),
    textStaticSrc: menuImg('artes_1.png'),
    textGifSrc   : menuImg('artes.gif'),
    angle        : 0,
    cursorAngle  : 0,
    cursorOffsetY: 60,
    pointer      : true,
    to           : '/artes',
  },
  {
    id           : 'encomendas',
    label        : 'Encomendas',
    bgStaticSrc  : menuImg('frame_1.png'),
    bgGifSrc     : menuImg('frame.gif'),
    textStaticSrc: menuImg('encomendas_1.png'),
    textGifSrc   : menuImg('encomendas.gif'),
    angle        : 22.5,
    cursorAngle  : 0,
    cursorOffsetY: 70,
    pointer      : true,
    disabled     : true,
  },
  {
    id           : 'sobre_mim',
    label        : 'Sobre Mim',
    bgStaticSrc  : menuImg('frame_1.png'),
    bgGifSrc     : menuImg('frame.gif'),
    textStaticSrc: menuImg('sobre_mim_1.png'),
    textGifSrc   : menuImg('sobre_mim.gif'),
    angle        : 40,
    cursorAngle  : -12,
    cursorOffsetY: 90,
    pointer      : true,
    to           : '/about',
  },
]

/**
 * Handles selection of a menu item emitted by `AngledGifMenu`.
 * @param {Object} item - The selected menu item configuration object.
 */
function handleMenuSelect(item) {
  console.log('Selected menu item:', item.id)
}

onMounted(() => {
  window.addEventListener('resize', handleResize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (resumeTimer) {
    window.clearTimeout(resumeTimer)
  }
})
</script>

<style scoped>
.view-wrapper {
  width               : 100%;
  max-width           : 100%;
  flex                : 1;
  display             : flex;
}

.main-content {
  position            : relative;
  z-index             : 1;
  width               : 100%;
  max-width           : 1240px;
  margin              : 0 auto;
  padding             : clamp(16px, 3vw, 32px);
  box-sizing          : border-box;
  display             : flex;
  align-items         : center;
  justify-content     : center;
}

.home-hbox {
  display             : flex;
  flex-direction      : row;
  align-items         : center;
  justify-content     : space-between;
  gap                 : clamp(24px, 5vw, 64px);
  width               : 100%;
  max-width           : 100%;
}

.left-gif-slot {
  flex                : 1 1 auto;
  min-width           : 0;
  display             : flex;
  align-items         : center;
  justify-content     : center;
}

.left-gif {
  display             : block;
  max-width           : 100%;
  max-height          : 70vh;
  object-fit          : contain;
}

.right-menu-slot {
  flex                : 0 0 auto;
  display             : flex;
  justify-content     : center;
  padding-left        : 24px;
  box-sizing          : border-box;
}

@media (max-width: 768px) {
  .main-content {
    align-items       : flex-start;
    padding           : 16px;
  }

  .home-hbox {
    flex-direction    : column;
    align-items       : stretch;
    justify-content   : flex-start;
    gap               : 0;
  }

  .left-gif-slot {
    display           : none;
  }

  .right-menu-slot {
    width             : 100%;
    padding-left      : 0;
  }
}
</style>