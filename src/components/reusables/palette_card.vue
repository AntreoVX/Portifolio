<template>
  <button
    type="button"
    class="palette-card"
    :class="{ 'is-disabled': disabled }"
    :style="cardStyle"
    :disabled="disabled"
    :aria-disabled="disabled"
    @click="handleClick"
  >
    <img
      :src="imageSrc"
      :alt="title"
      :class="['card-image', { 'card-image--centered': centerImage }]"
      draggable="false"
      decoding="async"
    />

    <div class="palette-overlay" aria-hidden="true" />

    <div v-if="tags.length" class="card-tags">
      <span
        v-for="(tag, index) in tags"
        :key="index"
        class="card-tag"
      >
        {{ tag }}
      </span>
    </div>

    <div class="card-footer">
      <h3 class="card-title">{{ title }}</h3>
      <p v-if="subtitle" class="card-subtitle">{{ subtitle }}</p>
    </div>
  </button>
</template>

<script setup>
/**
 * @file        palette_card.vue
 * @brief       Interactive card displaying an image with color tint, optional centering and pop-out hover zoom, tags, bottom text that hides on hover, and router/external navigation.
 * @displayName Palette Card
 */

import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  /** Source URL or imported asset path for the card image. */
  imageSrc: {
    type: String,
    required: true,
  },
  /** Main title displayed at the bottom of the card. */
  title: {
    type: String,
    required: true,
  },
  /** Optional subtitle displayed under the title. */
  subtitle: {
    type: String,
    default: '',
  },
  /** Optional small tags shown in the top-right corner. */
  tags: {
    type: Array,
    default: () => [],
  },
  /** Solid palette color overlay shown by default before hover. */
  paletteColor: {
    type: String,
    default: '#22c55e',
  },
  /** Opacity of the default color overlay (0 to 1). */
  tintOpacity: {
    type: Number,
    default: 0.80,
  },
  /** Optional CSS mix-blend-mode for the unhovered color overlay. */
  overlayBlendMode: {
    type: String,
    default: 'normal',
  },
  /** Card border color. */
  accentColor: {
    type: String,
    default: '#ffffff',
  },
  /** Centers the image inside the card instead of filling the full area. */
  centerImage: {
    type: Boolean,
    default: false,
  },
  /** Disables hover zoom, overlay fade, and click navigation. */
  disabled: {
    type: Boolean,
    default: false,
  },
  /** Vue Router location to navigate to on click. */
  to: {
    type: [String, Object],
    default: null,
  },
  /** External URL opened in a new tab when `to` is not set. */
  externalUrl: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select'])
const router = useRouter()

/** Computes CSS custom properties for palette overlay, tint opacity, blend mode, and card accent border. */
const cardStyle = computed(() => ({
  '--palette-color': props.paletteColor,
  '--tint-opacity': String(props.tintOpacity),
  '--overlay-blend-mode': props.overlayBlendMode,
  '--card-accent': props.accentColor,
}))

/**
 * Emits a select event and navigates via Vue Router or external URL when enabled.
 * @param {MouseEvent} event - DOM click event.
 * @returns {void}
 */
function handleClick(event) {
  if (props.disabled) {
    event.preventDefault()
    return
  }

  emit('select', event)

  if (props.to) {
    router.push(props.to)
  } else if (props.externalUrl) {
    window.open(props.externalUrl, '_blank', 'noopener,noreferrer')
  }
}
</script>

<style scoped>
.palette-card {
  position: relative;
  display: block;
  text-align: left;
  width: 100%;
  max-width: 340px;
  aspect-ratio: 3 / 4;
  padding: 0;
  border-radius: 14px;
  border: 3px solid var(--card-accent, #141414);
  overflow: visible;
  cursor: pointer;
  user-select: none;
  background: #141414;
  font-family: var(--font-default);
}

.palette-card:not(:disabled):hover,
.palette-card:not(:disabled):focus-visible {
  z-index: 10;
  outline: none;
}

.palette-card:disabled,
.palette-card.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.card-image {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 11px;
  object-fit: contain;
  object-position: center;
  transition: transform 250ms ease;
}

.palette-card:not(:disabled):hover .card-image,
.palette-card:not(:disabled):focus-visible .card-image {
  z-index: 4;
  transform: scale(1.15);
}

.card-image--centered {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  transform: translate(-50%, -50%) scale(1);
  width: auto;
  height: auto;
  max-width: 80%;
  max-height: 80%;
  transition: transform 250ms ease;
}

.palette-card:not(:disabled):hover .card-image--centered,
.palette-card:not(:disabled):focus-visible .card-image--centered {
  z-index: 4;
  transform: translate(-50%, -50%) scale(1.22);
}

.palette-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: 11px;
  background-color: var(--palette-color, #22c55e);
  mix-blend-mode: var(--overlay-blend-mode, normal);
  opacity: var(--tint-opacity, 0.85);
  pointer-events: none;
  transition: opacity 200ms ease;
}

.palette-card:not(:disabled):hover .palette-overlay,
.palette-card:not(:disabled):focus-visible .palette-overlay {
  opacity: 0;
}

.card-tags {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: flex-end;
  pointer-events: none;
  opacity: 1;
  transition: opacity 200ms ease;
}

.card-tag {
  padding: 4px 10px;
  border-radius: 999px;
  background: #ffffff;
  color: #141414;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.1;
}

.card-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  padding: 16px 18px;
  pointer-events: none;
  opacity: 1;
  transition: opacity 200ms ease;
}

.palette-card:not(:disabled):hover .card-tags,
.palette-card:not(:disabled):focus-visible .card-tags,
.palette-card:not(:disabled):hover .card-footer,
.palette-card:not(:disabled):focus-visible .card-footer {
  opacity: 0;
}

.card-title {
  margin: 0;
  color: #ffffff;
  font-size: clamp(1.3rem, 2.2vw, 1.75rem);
  font-weight: 800;
  line-height: 1.1;
}

.card-subtitle {
  margin: 6px 0 0;
  color: #ffffff;
  font-size: clamp(0.82rem, 1.3vw, 0.95rem);
  font-weight: 600;
  line-height: 1.25;
}
</style>