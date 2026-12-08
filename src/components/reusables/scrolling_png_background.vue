<template>
  <div
    class="scrolling-png-bg"
    :style="containerStyle"
    aria-hidden="true"
  >
    <div
      class="scrolling-png-track"
      :class="{
        'is-paused': paused,
        'is-crisp': crisp,
      }"
      :style="trackStyle"
    />
    <slot />
  </div>
</template>

<script setup>
/**
 * @file        ScrollingPngBackground.vue
 * @brief       Full-area repeating PNG background container with configurable scroll direction, speed, and sharpness.
 * @displayName Scrolling PNG Background
 */

import { computed } from 'vue'

const props = defineProps({
  /**
   * Source URL or imported asset path of the PNG background image.
   */
  src: {
    type: String,
    required: true,
  },
  /**
   * Scroll direction: 'left', 'right', 'up', 'down', diagonal keywords, or an angle in degrees.
   */
  direction: {
    type: [String, Number],
    default: 'left',
  },
  /**
   * Scroll speed in pixels per second. Set to 0 to stop movement.
   */
  speed: {
    type: Number,
    default: 40,
  },
  /**
   * Tile size in pixels or CSS length (e.g., 256, '200px', 'auto').
   */
  tileSize: {
    type: [Number, String],
    default: 'auto',
  },
  /**
   * Background opacity between 0 and 1.
   */
  opacity: {
    type: Number,
    default: 1,
  },
  /**
   * Pauses the scrolling animation when true.
   */
  paused: {
    type: Boolean,
    default: false,
  },
  /**
   * Uses crisp/pixelated image rendering to avoid softening sharp or pixel-art PNGs.
   */
  crisp: {
    type: Boolean,
    default: false,
  },
})

/**
 * Normalizes numeric or string CSS size values.
 * @param {number | string} value - Size value from props.
 * @returns {string} CSS size string.
 */
function formatSize(value) {
  if (typeof value === 'number') return `${value}px`
  return value || 'auto'
}

/**
 * Converts a named direction or angle into normalized X/Y unit vector components.
 * @param {string | number} dir - Direction keyword or angle in degrees.
 * @returns {{ x: number, y: number }} Unit movement vector.
 */
function resolveVector(dir) {
  if (typeof dir === 'number') {
    const rad = (dir * Math.PI) / 180
    return { x: Math.cos(rad), y: Math.sin(rad) }
  }

  const normalized = String(dir ?? '').trim().toLowerCase()

  if (normalized !== '' && !Number.isNaN(Number(normalized))) {
    const rad = (Number(normalized) * Math.PI) / 180
    return { x: Math.cos(rad), y: Math.sin(rad) }
  }

  switch (normalized) {
    case 'right':
      return { x: 1, y: 0 }
    case 'up':
      return { x: 0, y: -1 }
    case 'down':
      return { x: 0, y: 1 }
    case 'up-left':
    case 'top-left':
      return { x: -Math.SQRT1_2, y: -Math.SQRT1_2 }
    case 'up-right':
    case 'top-right':
      return { x: Math.SQRT1_2, y: -Math.SQRT1_2 }
    case 'down-left':
    case 'bottom-left':
      return { x: -Math.SQRT1_2, y: Math.SQRT1_2 }
    case 'down-right':
    case 'bottom-right':
      return { x: Math.SQRT1_2, y: Math.SQRT1_2 }
    case 'left':
    default:
      return { x: -1, y: 0 }
  }
}

const cycleDistance = 1024

const animationDurationSec = computed(() => {
  const absSpeed = Math.abs(props.speed)
  if (!absSpeed) return 0
  return cycleDistance / absSpeed
})

const containerStyle = computed(() => ({
  '--bg-opacity': props.opacity,
}))

const trackStyle = computed(() => {
  const speedSign = props.speed < 0 ? -1 : 1
  const vec = resolveVector(props.direction)
  const shiftX = Math.round(vec.x * cycleDistance * speedSign)
  const shiftY = Math.round(vec.y * cycleDistance * speedSign)
  const duration = animationDurationSec.value

  return {
    backgroundImage: props.src ? `url("${props.src}")` : 'none',
    backgroundSize: formatSize(props.tileSize),
    '--shift-x': `${shiftX}px`,
    '--shift-y': `${shiftY}px`,
    animation: duration > 0 ? `scrollBgTrack ${duration}s linear infinite` : 'none',
  }
})
</script>

<style>
@keyframes scrollBgTrack {
  from {
    transform: translate3d(0px, 0px, 0);
  }
  to {
    transform: translate3d(var(--shift-x, -1024px), var(--shift-y, 0px), 0);
  }
}
</style>

<style scoped>
.scrolling-png-bg {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.scrolling-png-track {
  position: absolute;
  inset: -1024px;
  background-repeat: repeat;
  background-position: 0 0;
  opacity: var(--bg-opacity, 1);
  transform: translate3d(0px, 0px, 0);
  will-change: transform;
}

.scrolling-png-track.is-crisp {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.scrolling-png-track.is-paused {
  animation-play-state: paused !important;
}
</style>