<template>
  <ScrollingPngBackground
    :src="bgPatternPng"
    direction="down-left"
    :speed="40"
    :tile-size="200"
    :paused="!animationsEnabled || isGifPaused"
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
            :item-cursor-src="animationsEnabled ? cursorSrc : ''"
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
import { useAnimations } from '@/composables/reduced_motion_check'
import ScrollingPngBackground from '@/components/reusables/scrolling_png_background.vue'
import AngledGifMenu from '@/components/reusables/gif_buttons_vbox.vue'

const { animationsEnabled } = useAnimations()

const isGifPaused = ref(false)
let resumeTimer = null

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

function handleResize() {
  pauseGifsTemporarily(400)
}

const menuImagesGlob = import.meta.glob('@/assets/img/menu/*.{png,jpg,jpeg,svg,webp,gif}', {
  import: 'default',
})

const urlCache = new Map()

async function loadMenuImg(filename) {
  if (!filename) return ''
  if (urlCache.has(filename)) {
    return urlCache.get(filename)
  }
  const entry = Object.entries(menuImagesGlob).find(([path]) => path.endsWith(`/${filename}`))
  const url = entry ? await entry[1]() : ''
  urlCache.set(filename, url)
  return url
}

const bgPatternPng = ref('')
const leftGifSrc = ref('')
const leftStaticSrc = ref('')
const cursorSrc = ref('')

const menuItems = ref([
  {
    id           : 'trabalhos',
    label        : 'Trabalhos',
    bgStaticSrc  : '',
    bgGifSrc     : '',
    textStaticSrc: '',
    textGifSrc   : '',
    files        : {
      bgStatic  : 'frame_1.png',
      bgGif     : 'frame.gif',
      textStatic: 'trabalhos_1.png',
      textGif   : 'trabalhos.gif',
    },
    angle        : -22.5,
    cursorAngle  : 0,
    cursorOffsetY: 60,
    pointer      : true,
    to           : '/trabalhos',
  },
  {
    id           : 'artes',
    label        : 'Artes',
    bgStaticSrc  : '',
    bgGifSrc     : '',
    textStaticSrc: '',
    textGifSrc   : '',
    files        : {
      bgStatic  : 'frame_1.png',
      bgGif     : 'frame.gif',
      textStatic: 'artes_1.png',
      textGif   : 'artes.gif',
    },
    angle        : 0,
    cursorAngle  : 0,
    cursorOffsetY: 60,
    pointer      : true,
    to           : '/artes',
  },
  {
    id           : 'encomendas',
    label        : 'Encomendas',
    bgStaticSrc  : '',
    bgGifSrc     : '',
    textStaticSrc: '',
    textGifSrc   : '',
    files        : {
      bgStatic  : 'frame_1.png',
      bgGif     : 'frame.gif',
      textStatic: 'encomendas_1.png',
      textGif   : 'encomendas.gif',
    },
    angle        : 22.5,
    cursorAngle  : 0,
    cursorOffsetY: 70,
    pointer      : true,
    disabled     : true,
  },
  {
    id           : 'sobre_mim',
    label        : 'Sobre Mim',
    bgStaticSrc  : '',
    bgGifSrc     : '',
    textStaticSrc: '',
    textGifSrc   : '',
    files        : {
      bgStatic  : 'frame_1.png',
      bgGif     : 'frame.gif',
      textStatic: 'sobre_mim_1.png',
      textGif   : 'sobre_mim.gif',
    },
    angle        : 40,
    cursorAngle  : -12,
    cursorOffsetY: 90,
    pointer      : true,
    to           : '/about',
  },
])

const activeLeftSrc = computed(() =>
  !animationsEnabled.value ? leftStaticSrc.value || leftGifSrc.value : leftGifSrc.value
)

const activeMenuItems = computed(() =>
  menuItems.value.map((item) => ({
    ...item,
    bgGifSrc: animationsEnabled.value ? item.bgGifSrc : '',
    textGifSrc: animationsEnabled.value ? item.textGifSrc : '',
  }))
)

async function initHomeAssets() {
  // Load above-the-fold static assets and left character first
  const [pattern, staticLeft, animLeft, cursor] = await Promise.all([
    loadMenuImg('BG_Pattern.png'),
    loadMenuImg('hank_1.png'),
    loadMenuImg('hank.gif'),
    loadMenuImg('moe.gif'), 
  ])

  bgPatternPng.value = pattern
  leftStaticSrc.value = staticLeft
  leftGifSrc.value = animLeft
  cursorSrc.value = cursor

  // Resolve static button images first, then animated button images
  menuItems.value = await Promise.all(
    menuItems.value.map(async (item) => {
      const [bgStaticSrc, textStaticSrc] = await Promise.all([
        loadMenuImg(item.files.bgStatic),
        loadMenuImg(item.files.textStatic),
      ])
      return {
        ...item,
        bgStaticSrc,
        textStaticSrc,
      }
    })
  )

  menuItems.value = await Promise.all(
    menuItems.value.map(async (item) => {
      const [bgGifSrc, textGifSrc] = await Promise.all([
        loadMenuImg(item.files.bgGif),
        loadMenuImg(item.files.textGif),
      ])
      return {
        ...item,
        bgGifSrc,
        textGifSrc,
      }
    })
  )
}

function handleMenuSelect(item) {
  console.log('Selected menu item:', item.id)
}

onMounted(() => {
  initHomeAssets()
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
