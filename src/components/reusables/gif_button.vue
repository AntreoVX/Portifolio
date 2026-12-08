<script setup lang="ts">
/**
 * @file        gif_button.vue
 * @brief       Interactive button component that swaps static and animated GIF layers on hover/focus, and stays always animated on mobile.
 * @displayName GIF Menu Button
 */

import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter, type RouteLocationRaw } from 'vue-router';

interface Props {
  label             : string;
  bgStaticSrc       : string;
  bgGifSrc?         : string;
  textStaticSrc     : string;
  textGifSrc?       : string;
  cursorSrc?        : string;
  cursorSize?       : string | number;
  cursorScale?      : number;
  cursorGap?        : string | number;
  cursorSide?       : 'left' | 'right';
  cursorAngle?      : number;
  cursorOffsetX?    : number;
  cursorOffsetY?    : number;
  width?            : string | number;
  height?           : string | number;
  maxWidth?         : string | number;
  maxHeight?        : string | number;
  pointer?          : boolean;
  angle?            : number;
  restartOnHover?   : boolean;
  disabled?         : boolean;
  to?               : RouteLocationRaw | null;
  externalUrl?      : string | null;
}

const props = withDefaults(defineProps<Props>(), {
  bgGifSrc      : '',
  textGifSrc    : '',
  cursorSrc     : '',
  cursorSize    : 'auto',
  cursorScale   : 1,
  cursorGap     : 0,
  cursorSide    : 'left',
  cursorAngle   : 0,
  cursorOffsetX : 0,
  cursorOffsetY : 0,
  width         : 220,
  height        : 'auto',
  maxWidth      : '100%',
  maxHeight     : 90,
  pointer       : false,
  angle         : 0,
  restartOnHover: false,
  disabled      : false,
  to            : null,
  externalUrl   : null,
});

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void;
}>();

const router = useRouter();
const isHovered = ref(false);
const isMobile = ref(false);
const hoverNonce = ref(0);

let mediaQuery: MediaQueryList | null = null;

function updateIsMobile() {
  if (typeof window === 'undefined') return;
  isMobile.value = mediaQuery ? mediaQuery.matches : window.innerWidth <= 768;
  if (isMobile.value) {
    isHovered.value = false;
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return;
  mediaQuery = window.matchMedia('(max-width: 768px)');
  updateIsMobile();
  mediaQuery.addEventListener('change', updateIsMobile);
});

onBeforeUnmount(() => {
  if (mediaQuery) {
    mediaQuery.removeEventListener('change', updateIsMobile);
  }
});

/**
 * Normalizes numeric or string dimension values into CSS size strings.
 * @param {string | number} val - Raw size value from props.
 * @param {string} fallback - Fallback CSS size when value is empty or nullish.
 * @returns {string} CSS-compatible size string.
 */
function toCssSize(val: string | number, fallback: string) {
  if (val === '' || val === undefined || val === null) return fallback;
  return typeof val === 'number' ? `${val}px` : val;
}

/**
 * Resolves a GIF URL, optionally appending a cache-busting query when restarting on hover.
 * @param {string} [gifSrc] - Base GIF asset URL.
 * @returns {string} Resolved GIF source URL.
 */
function resolveGifSrc(gifSrc?: string) {
  if (!gifSrc) return '';
  if (!props.restartOnHover || isMobile.value) return gifSrc;
  const sep = gifSrc.includes('?') ? '&' : '?';
  return `${gifSrc}${sep}v=${hoverNonce.value}`;
}

/**
 * Activates hover state on pointer enter or focus.
 * @returns {void}
 */
function handleEnter() {
  if (props.disabled) return;
  isHovered.value = true;
  if (props.restartOnHover && !isMobile.value) {
    hoverNonce.value += 1;
  }
}

/**
 * Clears hover state on pointer leave or blur.
 * @returns {void}
 */
function handleLeave() {
  isHovered.value = false;
}

/**
 * Emits click event and navigates via router or external URL when enabled.
 * @param {MouseEvent} event - DOM mouse click event.
 * @returns {void}
 */
function handleClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault();
    return;
  }

  emit('click', event);

  if (props.to) {
    router.push(props.to);
  } else if (props.externalUrl) {
    window.open(props.externalUrl, '_blank', 'noopener,noreferrer');
  }
}

const isAnimActive = computed(() => !props.disabled && (isHovered.value || isMobile.value));

const showBgGif = computed(() => Boolean(isAnimActive.value && props.bgGifSrc));
const showTextGif = computed(() => Boolean(isAnimActive.value && props.textGifSrc));
const showCursorGif = computed(() => Boolean(!props.disabled && isHovered.value && !isMobile.value && props.cursorSrc));

const activeBgGifSrc = computed(() => resolveGifSrc(props.bgGifSrc));
const activeTextGifSrc = computed(() => resolveGifSrc(props.textGifSrc));

const buttonStyle = computed(() => ({
  '--btn-angle'      : `${props.angle}deg`,
  '--btn-width'      : toCssSize(props.width, 'auto'),
  '--btn-height'     : toCssSize(props.height, 'auto'),
  '--btn-max-width'  : toCssSize(props.maxWidth, 'none'),
  '--btn-max-height' : toCssSize(props.maxHeight, 'none'),
  '--cursor-size'    : toCssSize(props.cursorSize, 'auto'),
  '--cursor-scale'   : `${props.cursorScale}`,
  '--cursor-gap'     : toCssSize(props.cursorGap, '8px'),
  '--cursor-angle'   : `${props.cursorAngle}deg`,
  '--cursor-offset-x': `${props.cursorOffsetX}px`,
  '--cursor-offset-y': `${props.cursorOffsetY}px`,
}));
</script>

<template>
  <button
    type="button"
    class="gif-menu-btn"
    :class="{
      'is-hovered'  : !disabled && isHovered,
      'is-disabled' : disabled,
      'has-pointer' : pointer,
      'cursor-left' : cursorSide === 'left',
      'cursor-right': cursorSide === 'right',
    }"
    :style="buttonStyle"
    :disabled="disabled"
    :aria-disabled="disabled"
    :aria-label="label"
    @mouseenter="handleEnter"
    @mouseleave="handleLeave"
    @pointerleave="handleLeave"
    @focus="handleEnter"
    @blur="handleLeave"
    @click="handleClick"
  >
    <span class="layer layer-bg" aria-hidden="true">
      <img
        v-if="bgStaticSrc"
        v-show="!showBgGif"
        :src="bgStaticSrc"
        alt=""
        draggable="false"
        decoding="async"
      />
      <img
        v-if="activeBgGifSrc"
        v-show="showBgGif"
        :src="activeBgGifSrc"
        alt=""
        draggable="false"
        decoding="async"
      />
    </span>

    <span class="layer layer-text">
      <img
        v-if="textStaticSrc"
        v-show="!showTextGif"
        :src="textStaticSrc"
        :alt="label"
        draggable="false"
        decoding="async"
      />
      <img
        v-if="activeTextGifSrc"
        v-show="showTextGif"
        :src="activeTextGifSrc"
        :alt="label"
        draggable="false"
        decoding="async"
      />
    </span>

    <img
      v-if="showCursorGif && cursorSrc"
      class="side-cursor"
      :src="cursorSrc"
      alt=""
      aria-hidden="true"
      draggable="false"
      decoding="async"
    />
  </button>
</template>

<style scoped>
.gif-menu-btn {
  position            : relative;
  display             : inline-grid;
  place-items         : center;
  width               : var(--btn-width, auto);
  height              : var(--btn-height, auto);
  max-width           : var(--btn-max-width, none);
  max-height          : var(--btn-max-height, none);
  padding             : 0;
  border              : 0;
  background          : transparent;
  cursor              : pointer;
  transform           : rotate(var(--btn-angle, 0deg));
  transition          : transform 140ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
  user-select         : none;
}

.gif-menu-btn:not(:disabled):hover,
.gif-menu-btn:not(:disabled):focus-visible {
  transform           : rotate(var(--btn-angle, 0deg)) scale(1.04);
  outline             : none;
}

.gif-menu-btn:disabled,
.gif-menu-btn.is-disabled {
  opacity             : 0.5;
  cursor              : not-allowed;
  pointer-events      : none;
}

.layer {
  grid-area           : 1 / 1;
  display             : grid;
  place-items         : center;
  width               : 100%;
  height              : 100%;
  pointer-events      : none;
}

.layer img {
  grid-area           : 1 / 1;
  display             : block;
  width               : var(--btn-width, auto);
  height              : var(--btn-height, auto);
  max-width           : var(--btn-max-width, 100%);
  max-height          : var(--btn-max-height, 100%);
  object-fit          : contain;
}

.layer-bg {
  z-index             : 1;
}

.layer-text {
  z-index             : 2;
}

.side-cursor {
  position            : absolute;
  top                 : 50%;
  z-index             : 3;
  width               : var(--cursor-size, auto);
  height              : var(--cursor-size, auto);
  max-width           : none;
  max-height          : none;
  object-fit          : contain;
  transform-origin    : center center;
  pointer-events      : none;
}

.gif-menu-btn.cursor-left .side-cursor {
  right               : calc(100% + var(--cursor-gap, 8px));
  transform           : translate3d(var(--cursor-offset-x, 0px), calc(-50% + var(--cursor-offset-y, 0px)), 0)
                        rotate(var(--cursor-angle, 0deg))
                        scale(var(--cursor-scale, 1));
}

.gif-menu-btn.cursor-right .side-cursor {
  left                : calc(100% + var(--cursor-gap, 8px));
  transform           : translate3d(var(--cursor-offset-x, 0px), calc(-50% + var(--cursor-offset-y, 0px)), 0)
                        rotate(var(--cursor-angle, 0deg))
                        scale(var(--cursor-scale, 1));
}

.gif-menu-btn:not(:disabled):hover .side-cursor,
.gif-menu-btn:not(:disabled):focus-visible .side-cursor {
  transform           : translate3d(var(--cursor-offset-x, 0px), calc(-50% + var(--cursor-offset-y, 0px)), 0)
                        rotate(var(--cursor-angle, 0deg))
                        scale(calc(var(--cursor-scale, 1) / 1.04));
}

@media (max-width: 768px) {
  .gif-menu-btn,
  .gif-menu-btn:not(:disabled):hover,
  .gif-menu-btn:not(:disabled):focus-visible {
    --btn-angle       : 0deg;
    display           : inline-grid;
    place-items       : center;
    width             : 100%;
    height            : auto;
    max-width         : 100%;
    max-height        : none;
    transform         : rotate(0deg);
  }

  .layer img {
    width             : 100%;
    height            : auto;
    max-width         : 100%;
    max-height        : none;
    object-fit        : contain;
  }

  .side-cursor {
    display           : none;
  }
}
</style>
