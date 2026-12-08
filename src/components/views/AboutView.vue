<template>
  <div class="about-view">
    <div class="about-container">
      <CharacterCard
        :name="aboutData.name"
        :description="aboutData.description"
        :image="aboutData.image"
        orientation="vertical"
        imageSize="340px"
        imagePadding="0"
        title-font-size="32px"
        body-font-size="24px"
      />
    </div>
  </div>
</template>

<script setup>
/**
 * @file        AboutView.vue
 * @brief       About view displaying a single character card with an image and text
 * @displayName About View
 */

import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import CharacterCard from '@/components/reusables/character_card.vue'
import aboutImage from '@/assets/img/meta/foto_minha.jpg'

defineOptions({
  name: 'AboutView'
})

const { t } = useI18n()

const aboutData = computed(() => ({
  name: "Anthony Souza",
  description: [
    'Sou estudante finalista de Design Gráfico, com 8 anos de experiência em desenho digital e 4 anos de prática em design gráfico, atuando na criação de identidades visuais, logotipos e cartazes. Trabalho com um ecossistema versátil de ferramentas incluindo Photoshop, Adobe Animate, Clip Studio, Canva, Vegas e Aseprite o que me permite transitar entre ilustração, animação, pixel art e peças gráficas.',
    'Valorizo o trabalho em equipe, tenho facilidade para conduzir processos com paciência e estruturo projetos de forma clara, didática e organizada. Além da área criativa, trago uma bagagem multidisciplinar com 2 anos incompletos de formação na área de Medicina Veterinária e Ameaças Biológicas, além de fluência em inglês e noções iniciais de japonês.',
    'Atualmente, estou desenvolvendo o projeto universitário FeiraZine dentro da universidade UNAMA. Confira mais detalhes na aba de Trabalhos.'
  ],
  image: aboutImage
}))
</script>

<style scoped>
.about-view {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.about-container {
  width: 100%;
  max-width: 1200px;
  padding: clamp(16px, 3vw, 36px) clamp(12px, 3vw, 24px);
  box-sizing: border-box;
}

.about-container :deep(.character-info h3),
.about-container :deep(.character-info p) {
  font-family: var(--font-default, sans-serif);
}
</style>