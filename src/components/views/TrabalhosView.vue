<template>
  <section class="trabalhos-view">
    <img
      v-if="animationsEnabled && bgGifSrc"
      :src="bgGifSrc"
      alt=""
      aria-hidden="true"
      class="trabalhos-bg-gif"
      draggable="false"
      decoding="async"
    />

    <div class="trabalhos-inner">
      <div class="cards-grid">
        <PaletteCard
          v-for="item in trabalhosItems"
          :key="item.id"
          :image-src="item.imageSrc"
          :title="item.title"
          :subtitle="item.subtitle"
          :tags="item.tags"
          :palette-color="item.paletteColor"
          :tint-opacity="item.tintOpacity"
          :accent-color="item.accentColor"
          :center-image="Boolean(item.centerImage)"
          :to="item.to"
          @select="handleSelect(item)"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * @file        TrabalhosView.vue
 * @brief       View displaying four work items in a 2x2 grid of PaletteCard components over a black background and max-fit aspect-preserving GIF.
 * @displayName Trabalhos View
 */

import { onMounted, ref } from 'vue'
import { useAnimations } from '@/composables/reduced_motion_check'
import PaletteCard from '@/components/reusables/palette_card.vue'

const { animationsEnabled } = useAnimations()

const trabalhosImagesGlob = import.meta.glob('@/assets/img/trabalhos/*.{png,jpg,jpeg,svg,webp,gif}', {
  import: 'default',
})

const bgGifSrc = ref('')

const trabalhosItems = ref([
  {
    id          : 'trabalho_1',
    imageSrc    : '',
    fileName    : 'Fanzine_feirazine.png',
    title       : 'FeiraZine',
    subtitle    : 'Feira cultura e incentivo á leitura',
    tags        : ['Fanzine', 'Produto', '2026'],
    paletteColor: '#301934',
    accentColor : '#F4C96D',
    to          : '/trabalhos/trabalho_1',
  },
  {
    id          : 'trabalho_2',
    imageSrc    : '',
    fileName    : 'Caluma_EMBALAGEM_Croped.png',
    title       : 'Embalagem Caluma',
    subtitle    : 'Embalagem reutilizável e design histórico',
    tags        : ['Embalagem', 'BauHaus', '2026'],
    paletteColor: '#301934',
    accentColor : '#ffffff',
    to          : '/trabalhos/trabalho_2',
  },
  {
    id          : 'trabalho_3',
    imageSrc    : '',
    fileName    : 'Ser_NAVEGA_Croped.png',
    title       : 'Rota Azul',
    subtitle    : 'Acessibilidade e GPS adaptável',
    tags        : ['Acessibilidade', 'Aplicativo', '2026'],
    paletteColor: '#301934',
    accentColor : '#009CDF',
    to          : '/trabalhos/trabalho_3',
  },
  {
    id          : 'trabalho_4',
    imageSrc    : '',
    fileName    : 'poster_nao_olhe_para_o_ceu.png',
    title       : 'Não Olhe Para o Céu',
    subtitle    : 'Animação de terror e videoclipe',
    tags        : ['Poster', 'Brutalismo', '2026'],
    paletteColor: '#301934',
    accentColor : '#FF0000',
    to          : '/trabalhos/trabalho_4',
  },
])

async function loadTrabalhosImages() {
  const entries = Object.entries(trabalhosImagesGlob)

  const resolveByName = async (filename) => {
    const found = entries.find(([path]) => path.endsWith(`/${filename}`))
    return found ? await found[1]() : ''
  }

  bgGifSrc.value = await resolveByName('earthbound-bg-170-169.gif')

  trabalhosItems.value = await Promise.all(
    trabalhosItems.value.map(async (item) => ({
      ...item,
      imageSrc: await resolveByName(item.fileName),
    }))
  )
}

onMounted(() => {
  loadTrabalhosImages()
})

/**
 * Handles selection of a work card in the grid.
 * @param {Object} item - Selected work item data.
 * @returns {void}
 */
function handleSelect(item) {
  console.log('Selected trabalho:', item.id)
}
</script>

<style scoped>
.trabalhos-view {
  position: relative;
  width: 100%;
  min-height: 100dvh;
  background-color: #000000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: clamp(20px, 4vw, 48px);
  box-sizing: border-box;
  overflow: clip;
}

.trabalhos-bg-gif {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  object-fit: contain;
  z-index: 0;
  pointer-events: none;
  opacity: 25%;
}

.trabalhos-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 780px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 3vw, 32px);
  justify-items: center;
}

@media (max-width: 640px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>
