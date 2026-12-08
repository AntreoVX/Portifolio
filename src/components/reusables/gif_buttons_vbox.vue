<script setup lang="ts">
/**
 * @file        gif_buttons_vbox.vue
 * @brief       Vertical stacked menu container that arranges `GifMenuButton` items with optional tilts and horizontal offsets.
 * @displayName Angled GIF Menu
 */

import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import GifMenuButton from '@/components/reusables/gif_button.vue'

export interface GifMenuItem {
  id              : string;
  label           : string;
  bgStaticSrc     : string;
  bgGifSrc?       : string;
  textStaticSrc   : string;
  textGifSrc?     : string;
  cursorSrc?      : string;
  cursorSize?     : string | number;
  cursorScale?    : number;
  cursorGap?      : string | number;
  cursorSide?     : 'left' | 'right';
  cursorAngle?    : number;
  cursorOffsetX?  : number;
  cursorOffsetY?  : number;
  width?          : string | number;
  height?         : string | number;
  maxWidth?       : string | number;
  maxHeight?      : string | number;
  pointer?        : boolean;
  angle?          : number;
  offsetX?        : number;
  disabled?       : boolean;
  to?             : RouteLocationRaw | null;
  externalUrl?    : string | null;
}

interface Props {
  items             : GifMenuItem[];
  itemCursorSrc?    : string;
  itemCursorSize?   : string | number;
  itemCursorScale?  : number;
  itemCursorGap?    : string | number;
  itemCursorSide?   : 'left' | 'right';
  itemCursorAngle?  : number;
  itemCursorOffsetX?: number;
  itemCursorOffsetY?: number;
  angles?           : number[];
  offsetsX?         : number[];
  gap?              : number;
  itemWidth?        : string | number;
  itemHeight?       : string | number;
  itemMaxWidth?     : string | number;
  itemMaxHeight?    : string | number;
  restartOnHover?   : boolean;
}

const props = withDefaults(defineProps<Props>(), {
  itemCursorSrc    : '',
  itemCursorSize   : 36,
  itemCursorScale  : 1,
  itemCursorGap    : 8,
  itemCursorSide   : 'left',
  itemCursorAngle  : 0,
  itemCursorOffsetX: 0,
  itemCursorOffsetY: 0,
  angles           : () => [0],
  offsetsX         : () => [0],
  gap              : 4,
  itemWidth        : 220,
  itemHeight       : 'auto',
  itemMaxWidth     : '100%',
  itemMaxHeight    : 90,
  restartOnHover   : false,
});

const emit = defineEmits<{
  (e: 'select', item: GifMenuItem): void;
}>();

const listStyle = computed(() => ({
  '--menu-gap': `${props.gap}px`,
}));

/**
 * Resolves the rotation angle for a menu item by index fallback.
 * @param {GifMenuItem} item - Menu item configuration.
 * @param {number} index - Item index in the list.
 * @returns {number} Rotation angle in degrees.
 */
function getAngle(item: GifMenuItem, index: number) {
  if (typeof item.angle === 'number') return item.angle;
  return props.angles[index % props.angles.length] ?? 0;
}

/**
 * Resolves the horizontal offset for a menu item by index fallback.
 * @param {GifMenuItem} item - Menu item configuration.
 * @param {number} index - Item index in the list.
 * @returns {number} Horizontal offset in pixels.
 */
function getOffsetX(item: GifMenuItem, index: number) {
  if (typeof item.offsetX === 'number') return item.offsetX;
  return props.offsetsX[index % props.offsetsX.length] ?? 0;
}
</script>

<template>
  <nav class="angled-gif-menu" aria-label="Main menu">
    <ul class="menu-list" :style="listStyle">
      <li
        v-for="(item, index) in items"
        :key="item.id"
        class="menu-item"
        :style="{ '--item-offset-x': `${getOffsetX(item, index)}px` }"
      >
        <GifMenuButton
          :label="item.label"
          :bg-static-src="item.bgStaticSrc"
          :bg-gif-src="item.bgGifSrc"
          :text-static-src="item.textStaticSrc"
          :text-gif-src="item.textGifSrc"
          :cursor-src="item.cursorSrc ?? itemCursorSrc"
          :cursor-size="item.cursorSize ?? itemCursorSize"
          :cursor-scale="item.cursorScale ?? itemCursorScale"
          :cursor-gap="item.cursorGap ?? itemCursorGap"
          :cursor-side="item.cursorSide ?? itemCursorSide"
          :cursor-angle="item.cursorAngle ?? itemCursorAngle"
          :cursor-offset-x="item.cursorOffsetX ?? itemCursorOffsetX"
          :cursor-offset-y="item.cursorOffsetY ?? itemCursorOffsetY"
          :width="item.width ?? itemWidth"
          :height="item.height ?? itemHeight"
          :max-width="item.maxWidth ?? itemMaxWidth"
          :max-height="item.maxHeight ?? itemMaxHeight"
          :pointer="item.pointer"
          :angle="getAngle(item, index)"
          :restart-on-hover="restartOnHover"
          :disabled="item.disabled"
          :to="item.to"
          :external-url="item.externalUrl"
          @click="emit('select', item)"
        />
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.angled-gif-menu {
  display             : inline-block;
  max-width           : 100%;
}

.menu-list {
  list-style          : none;
  margin              : 0;
  padding             : 0;
  display             : flex;
  flex-direction      : column;
  align-items         : flex-start;
  gap                 : var(--menu-gap, 4px);
}

.menu-item {
  transform           : translate3d(var(--item-offset-x, 0px), 0, 0);
  transition          : transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.menu-item:hover,
.menu-item:focus-within {
  transform           : translate3d(calc(var(--item-offset-x, 0px) + 6px), 0, 0);
  will-change         : transform;
}
@media (max-width: 768px) {
  .angled-gif-menu {
    display           : block;
    width             : 100%;
  }

  .menu-list {
    align-items       : center;
    gap               : clamp(6px, 2vw, 12px);
  }

  .menu-item,
  .menu-item:hover,
  .menu-item:focus-within {
    width             : 100%;
    max-width         : 240px;
    height            : auto;
    transform         : none;
    will-change       : auto;
  }
}
</style>