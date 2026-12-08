<template>
  <!-- Mobile Top Bar (visible on <= 768px) -->
  <header
    class="mobile-topbar"
    :style="{
      backgroundColor: bgColor || 'var(--nav-bg-color, #1a2726)',
      borderBottomColor: borderColor || 'var(--nav-border-color, #b5d682)'
    }"
  >
    <RouterLink :to="brandTo" class="side-nav__brand-link" @click="closeMobileMenu">
      <img
        v-if="brandImage"
        :src="brandImage"
        :alt="brandText || 'Brand logo'"
        class="side-nav__brand-img mobile-topbar__brand-img"
      />
      <span v-else class="side-nav__brand-text">{{ brandText }}</span>
    </RouterLink>

    <button
      type="button"
      class="mobile-topbar__toggle"
      :aria-expanded="isMobileOpen"
      aria-label="Toggle navigation menu"
      @click="isMobileOpen = !isMobileOpen"
    >
      <span class="mobile-topbar__bar"></span>
      <span class="mobile-topbar__bar"></span>
      <span class="mobile-topbar__bar"></span>
    </button>
  </header>

  <!-- Backdrop overlay when mobile drawer is open -->
  <Transition name="nav-backdrop">
    <div
      v-if="isMobileOpen"
      class="side-nav__backdrop"
      @click="closeMobileMenu"
    ></div>
  </Transition>

  <aside
    class="side-nav"
    :class="{ 'is-mobile-open': isMobileOpen }"
    :style="{
      width: width,
      backgroundColor: bgColor || 'var(--nav-bg-color, #1a2726)',
      borderRightColor: borderColor || 'var(--nav-border-color, #b5d682)'
    }"
    aria-label="Primary Sidebar Navigation"
  >
    <div
      class="side-nav__header"
      :style="{ borderBottomColor: dividerColor || 'var(--nav-divider-color, #c8df96)' }"
    >
      <slot name="brand">
        <RouterLink :to="brandTo" class="side-nav__brand-link" @click="closeMobileMenu">
          <img
            v-if="brandImage"
            :src="brandImage"
            :alt="brandText || 'Brand logo'"
            class="side-nav__brand-img"
          />
          <span v-else class="side-nav__brand-text">{{ brandText }}</span>
        </RouterLink>
      </slot>
    </div>

    <nav class="side-nav__menu">
      <ul class="side-nav__list">
        <li
          v-for="item in items"
          :key="item.to || item.label"
          class="side-nav__item"
        >
          <span
            v-if="isItemDisabled(item)"
            class="side-nav__link is-disabled"
            role="link"
            aria-disabled="true"
            tabindex="-1"
            :style="{
              '--nav-item-icon-color': item.iconColor || 'var(--nav-icon-color, #c8df96)'
            }"
          >
            <span
              v-if="item.icon && !brokenIcons[item.label]"
              class="side-nav__icon"
            >
              <span
                v-if="isInlineSvg(item.icon)"
                class="side-nav__svg-wrap"
                v-html="item.icon"
              ></span>
              <img
                v-else
                :src="item.icon"
                :alt="item.label"
                class="side-nav__icon-img"
                @error="brokenIcons[item.label] = true"
              />
            </span>
            <span class="side-nav__label">{{ item.label }}</span>
          </span>

          <a
            v-else-if="item.external"
            :href="item.to"
            target="_blank"
            rel="noopener noreferrer"
            class="side-nav__link"
            :style="{
              '--nav-item-icon-color': item.iconColor || 'var(--nav-icon-color, #c8df96)'
            }"
            @click="closeMobileMenu"
          >
            <span
              v-if="item.icon && !brokenIcons[item.label]"
              class="side-nav__icon"
            >
              <span
                v-if="isInlineSvg(item.icon)"
                class="side-nav__svg-wrap"
                v-html="item.icon"
              ></span>
              <img
                v-else
                :src="item.icon"
                :alt="item.label"
                class="side-nav__icon-img"
                @error="brokenIcons[item.label] = true"
              />
            </span>
            <span class="side-nav__label">{{ item.label }}</span>
          </a>

          <RouterLink
            v-else
            :to="item.to"
            class="side-nav__link"
            active-class="is-active"
            :style="{
              '--nav-item-icon-color': item.iconColor || 'var(--nav-icon-color, #c8df96)'
            }"
            @click="closeMobileMenu"
          >
            <span
              v-if="item.icon && !brokenIcons[item.label]"
              class="side-nav__icon"
            >
              <span
                v-if="isInlineSvg(item.icon)"
                class="side-nav__svg-wrap"
                v-html="item.icon"
              ></span>
              <img
                v-else
                :src="item.icon"
                :alt="item.label"
                class="side-nav__icon-img"
                @error="brokenIcons[item.label] = true"
              />
            </span>
            <span class="side-nav__label">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <div
      v-if="copyright || $slots.footer"
      class="side-nav__footer"
      :style="{ borderTopColor: dividerColor || 'var(--nav-divider-color, #c8df96)' }"
    >
      <slot name="footer">
        <span
          v-if="copyright"
          class="side-nav__copyright"
          :style="{ color: copyrightColor || 'var(--nav-copyright-color, #e6c86e)' }"
        >
          {{ copyright }}
        </span>
      </slot>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'

const route = useRoute()
const brokenIcons = reactive({})
const isMobileOpen = ref(false)

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  disabledItems: {
    type: Array,
    default: () => []
  },
  brandTo: {
    type: [String, Object],
    default: '/'
  },
  width: {
    type: String,
    default: 'var(--nav-width, 260px)'
  },
  bgColor: {
    type: String,
    default: ''
  },
  borderColor: {
    type: String,
    default: ''
  },
  dividerColor: {
    type: String,
    default: ''
  },
  brandImage: {
    type: String,
    default: ''
  },
  brandText: {
    type: String,
    default: 'site.uk'
  },
  copyright: {
    type: String,
    default: ''
  },
  copyrightColor: {
    type: String,
    default: ''
  }
})

function isItemDisabled(item) {
  if (!item) return false
  if (item.disabled) return true

  const targetPath = typeof item.to === 'string' ? item.to : item.to?.path
  return props.disabledItems.some(
    (entry) =>
      entry === item.label ||
      (targetPath && entry === targetPath)
  )
}

function isInlineSvg(value) {
  return typeof value === 'string' && value.includes('<svg')
}

function closeMobileMenu() {
  isMobileOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isMobileOpen.value) {
    closeMobileMenu()
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileOpen.value = false
  }
)

watch(isMobileOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.mobile-topbar {
  display: none;
}

.side-nav__backdrop {
  display: none;
}

.side-nav {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 20;
  height: 100dvh;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: var(--nav-bg-color, #1a2726);
  border-right-width: var(--nav-border-width, 3px);
  border-right-style: var(--nav-border-style, solid);
  border-right-color: var(--nav-border-color, #b5d682);
  box-sizing: border-box;
  flex-shrink: 0;
  user-select: none;
  overflow: hidden;
  transition: transform 0.22s ease;
}

.side-nav__header {
  padding: var(--nav-header-padding, 18px 20px);
  border-bottom-width: var(--nav-divider-width, 1px);
  border-bottom-style: var(--nav-divider-style, solid);
  border-bottom-color: var(--nav-divider-color, #c8df96);
  display: flex;
  align-items: center;
  justify-content: center;
}

.side-nav__brand-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  min-width: 0;
}

.side-nav__brand-img {
  max-width: 100%;
  max-height: var(--nav-brand-img-max-height, 54px);
  width: auto;
  height: auto;
  display: block;
}

.side-nav__brand-text {
  font-family: var(--nav-brand-font, var(--font-default));
  font-size: var(--nav-brand-font-size, 24px);
  font-weight: var(--nav-brand-font-weight, 700);
  letter-spacing: var(--nav-brand-letter-spacing, 0.5px);
  color: var(--nav-brand-color, #7cc48c);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.side-nav__menu {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--nav-menu-padding, 20px 24px);
}

.side-nav__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--nav-item-gap, 22px);
}

.side-nav__link {
  display: flex;
  align-items: center;
  gap: var(--nav-link-gap, 16px);
  text-decoration: none;
  background-color: var(--nav-button-bg, transparent);
  color: var(--nav-button-color, #e9f1ee);
  font-family: var(--nav-button-font, var(--font-default));
  font-size: var(--nav-button-font-size, 16px);
  font-weight: var(--nav-button-font-weight, 500);
  line-height: var(--nav-button-line-height, 1.3);
  padding: var(--nav-button-padding, 8px 12px);
  border-radius: var(--nav-button-border-radius, 8px);
  transition: color 0.15s ease, background-color 0.15s ease, transform 0.15s ease;
}

.side-nav__link.is-disabled {
  opacity: var(--nav-button-disabled-opacity, 0.42);
  color: var(--nav-button-disabled-color, var(--nav-button-color, #e9f1ee));
  background-color: var(--nav-button-disabled-bg, transparent);
  cursor: not-allowed;
  pointer-events: none;
}

.side-nav__label {
  min-width: 0;
  overflow-wrap: anywhere;
}

.side-nav__icon {
  width: var(--nav-icon-size, 28px);
  height: var(--nav-icon-size, 28px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--nav-item-icon-color, var(--nav-icon-color, #c8df96));
  transition: color 0.15s ease;
}

.side-nav__svg-wrap {
  width: 100%;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.side-nav__icon-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.side-nav__icon :deep(svg) {
  width: 100% !important;
  height: 100% !important;
  display: block;
}

.side-nav__link:not(.is-disabled):hover {
  background-color: var(--nav-button-hover-bg, transparent);
  color: var(--nav-button-hover-color, var(--nav-active-color, #45b67c));
}

.side-nav__link:not(.is-disabled):hover .side-nav__icon {
  color: var(--nav-icon-hover-color, var(--nav-active-color, #45b67c));
}

.side-nav__link:not(.is-disabled).is-active {
  background-color: var(--nav-button-active-bg, transparent);
  color: var(--nav-button-active-color, var(--nav-active-color, #45b67c));
}

.side-nav__link:not(.is-disabled).is-active .side-nav__icon {
  color: var(--nav-icon-active-color, var(--nav-active-color, #45b67c));
}

.side-nav__footer {
  margin-top: auto;
  padding: var(--nav-footer-padding, 12px 18px);
  border-top-width: var(--nav-divider-width, 1px);
  border-top-style: var(--nav-divider-style, solid);
  border-top-color: var(--nav-divider-color, #c8df96);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--nav-footer-gap, 12px);
}

.side-nav__copyright {
  font-family: var(--nav-copyright-font, var(--font-default));
  font-size: var(--nav-copyright-font-size, 13px);
  line-height: var(--nav-copyright-line-height, 1.2);
  color: var(--nav-copyright-color, #e6c86e);
  text-align: right;
  margin-left: auto;
}

.nav-backdrop-enter-active,
.nav-backdrop-leave-active {
  transition: opacity 0.2s ease;
}

.nav-backdrop-enter-from,
.nav-backdrop-leave-to {
  opacity: 0;
}

@media (max-width: 1024px) and (min-width: 769px) {
  .side-nav {
    width: min(var(--nav-width, 260px), 240px);
  }

  .side-nav__menu {
    padding: 16px 18px;
  }

  .side-nav__list {
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .side-nav__header {
    display: none;
  }

  .mobile-topbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
    height: var(--mobile-topbar-height, 64px);
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom-width: var(--nav-border-width, 3px);
    border-bottom-style: var(--nav-border-style, solid);
    box-sizing: border-box;
  }

  .mobile-topbar__brand-img {
    max-height: 40px;
  }

  .mobile-topbar__toggle {
    width: 44px;
    height: 44px;
    padding: 8px;
    background: transparent;
    border: 2px solid currentColor;
    border-radius: 8px;
    color: var(--nav-button-color, #e9f1ee);
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .mobile-topbar__bar {
    width: 20px;
    height: 2px;
    background-color: currentColor;
    border-radius: 2px;
    display: block;
  }

  .side-nav__backdrop {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 24;
    background-color: rgba(0, 0, 0, 0.55);
  }

  .side-nav {
    top: var(--mobile-topbar-height, 64px);
    bottom: 0;
    height: calc(100dvh - var(--mobile-topbar-height, 64px));
    z-index: 25;
    width: min(var(--nav-width, 260px), 84vw) !important;
    transform: translateX(-100%);
  }

  .side-nav.is-mobile-open {
    transform: translateX(0);
  }

  .side-nav__menu {
    padding: 16px 18px;
  }

  .side-nav__list {
    gap: 14px;
  }

  .side-nav__link {
    min-height: 44px;
    padding: 10px 12px;
  }
}

@media (max-width: 480px) {
  .mobile-topbar {
    padding: 0 12px;
  }

  .side-nav {
    width: min(var(--nav-width, 260px), 88vw) !important;
  }

  .side-nav__link {
    gap: 12px;
    font-size: 15px;
  }
}

@media (max-height: 540px) {
  .side-nav__menu {
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .side-nav__list {
    gap: 8px;
  }

  .side-nav__link {
    min-height: 38px;
    padding: 6px 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .side-nav,
  .side-nav__link,
  .side-nav__icon,
  .nav-backdrop-enter-active,
  .nav-backdrop-leave-active {
    transition: none;
  }
}
</style>