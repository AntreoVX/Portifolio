<template>
  <div class="main-content trabalhos-detailed-view">
    <img
      v-if="animationsEnabled && bgGifSrc"
      :src="bgGifSrc"
      alt=""
      aria-hidden="true"
      class="trabalhos-bg-gif"
      draggable="false"
      decoding="async"
    />

    <div class="about-page-container">
      <div
        v-if="pageTitle"
        class="trabalho-page-title-container"
        :style="{
          alignSelf: pageTitleAlign === 'center' ? 'center' : (pageTitleAlign === 'right' ? 'flex-end' : 'flex-start')
        }"
      >
        <h1
          class="trabalho-page-title"
          :style="{
            textAlign: pageTitleAlign,
            color: pageTitleColor
          }"
        >
          {{ pageTitle }}
        </h1>
      </div>

      <ContentSection
        v-for="(section, index) in activeSections"
        :key="`${activeTrabalhoId}-${index}`"
        :heading="section.title"
        :text="section.text"
        :mediaSrc="section.image"
        :mediaType="section.content_type"
        :mediaAlt="section.mediaAlt"
        :mediaCaption="section.mediaCaption"
        :mediaPosition="section.mediaPosition ?? (index % 2 === 0 ? 'left' : 'right')"
        :imageOpenable="section.imageOpenable ?? false"
        :headingAlign="section.headingAlign ?? 'left'"
        :textMargin="section.textMargin ?? '0 10px 0 0'"
        :textPadding="section.textPadding ?? (index % 2 === 0 ? '20px 40px 20px 21px' : '20px 40px 20px 21px')"
        :mediaFit="section.mediaFit ?? 'contain'"
        :mediaBorder="section.mediaBorder ?? '4px solid #A52A2A'"
        :textBorder="section.textBorder ?? '4px solid #A52A2A'"
        :textBorderRadius="section.textBorderRadius ?? '25px'"
        :textShadow="section.textShadow ?? '6px 6px 0px #A52A2A'"
        :border="section.border ?? 'transparent'"
        :contentBg="section.contentBg"
        :layout="section.layout ?? 'horizontal'"
        :actionsAlign="section.actionsAlign"
        :staticMediaSrc="section.staticMediaSrc"
        :mediaWidth="section.mediaWidth ?? '535px'"
        :mediaHeight="section.mediaHeight ?? 'auto'"
        headerPosition="inside"
        textAlign="left"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAnimations } from '@/composables/reduced_motion_check'
import ContentSection from '@/components/reusables/content_section.vue'

const route = useRoute()
const { animationsEnabled } = useAnimations()

const trabalhosImagesGlob = import.meta.glob(
  '@/assets/img/trabalhos/*.{png,jpg,jpeg,svg,webp,gif}',
  {
    import: 'default',
  }
)

const imageUrlCache = new Map()

async function resolveTrabalhosImg(filename) {
  if (!filename) return ''
  if (imageUrlCache.has(filename)) {
    return imageUrlCache.get(filename)
  }
  const entry = Object.entries(trabalhosImagesGlob).find(([path]) =>
    path.endsWith(`/${filename}`)
  )
  const url = entry ? await entry[1]() : ''
  imageUrlCache.set(filename, url)
  return url
}

const bgGifSrc = ref('')

const trabalhoConfigs = {
  trabalho_1: {
    pageTitle: 'FeiraZine',
    titleAlign: 'center',
    titleColor: '#F4C96D',
    sections: [
      {
        title: '',
        text: [
          'O FeiraZine é um festival cultural universitário criado por alunos do 4º semestre de Design Gráfico a partir do briefing de desenvolver uma feira literária com incentivo à leitura. Aplicando Design Thinking, o grupo transformou a proposta em uma experiência acessível, lúdica e conectada ao público jovem, inspirando-se na cultura de fã para fã e na essência independente dos fanzines.',
        ],
        imageFile: 'Fanzine_feirazine.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaPosition: 'right',
        layout: 'horizontal',
        mediaBorder: 'none',
        textBorder: '4px solid #F4C96D',
      },
      {
        title: '',
        text: [
          'Entendendo que o desinteresse juvenil está ligado ao formato tradicional das obras e não à falta de interesse por conteúdo, o grupo usou o Design Thinking para criar uma experiência acessível, divertida e conectada ao universo desse público, inspirada na cultura de fã para fã e nos fanzines.',
        ],
        imageFile: 'ICONE_FEIRAZINE_MASCOTE.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaPosition: 'left',
        textBorder: '4px solid #F4C96D',
      },
    ],
  },
  trabalho_2: {
    pageTitle: 'Embalagem Caluma',
    titleAlign: 'center',
    titleColor: '#ffffff',
    sections: [
      {
        title: '',
        text: 'Criada para o universo do Design Gráfico, esta embalagem é uma caixa magnética reutilizável com estética inspirada na Bauhaus, unindo formas geométricas puras e funcionalidade acima de tudo. Seu interior espaçoso e estruturado acomoda com praticidade cadernetas, tablets e outros itens maiores usados na rotina criativa.',
        imageFile: 'Caluma_EMBALAGEM.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: '4px solid #4F5382',
        textBorder: '4px solid #4F5382',
        textShadow: '6px 6px 0px #4F5382',
      },
      {
        title: '',
        text: 'Para incentivar o reuso e a personalização, o conjunto acompanha figurinhas versáteis que podem ser coladas em qualquer superfície. Assim, a peça deixa de ser um simples descarte e se torna um organizador durável, prático e com a identidade de quem usa.',
        imageFile: 'Poster_Embalagem.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: '4px solid #4F5382',
        textBorder: '4px solid #4F5382',
        textShadow: '6px 6px 0px #4F5382',
      },
    ],
  },
  trabalho_3: {
    pageTitle: 'Rota Azul',
    titleColor: '#009CDF',
    titleAlign: 'center',
    sections: [
      {
        title: '',
        text: 'Voltado para promover acessibilidade e autonomia no ambiente universitário, este aplicativo foi desenvolvido para auxiliar pessoas neurodivergentes e Pessoas com Deficiência (PCDs) na locomoção pelo campus. A plataforma ajuda os estudantes a localizarem salas de aula e se direcionarem com segurança para áreas básicas da faculdade, reduzindo barreiras de orientação e sobrecargas no dia a dia acadêmico.',
        imageFile: 'Ser_NAVEGA.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: '4px solid #009CDF',
        textBorder: '4px solid #009CDF',
        textShadow: '6px 6px 0px #009CDF',
      },
      {
        title: '',
        text: 'Com foco em fácil acesso e usabilidade intuitiva, a interface do sistema se adapta às necessidades individuais de cada usuário. Dessa forma, o aplicativo transforma a experiência de circular pela universidade em um processo mais claro, inclusivo e acolhedor, garantindo maior independência e pertencimento estudantil.',
        imageFile: 'Ser_NAVEGA1.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: '4px solid #009CDF',
        textBorder: '4px solid #009CDF',
        textShadow: '6px 6px 0px #009CDF',
      },
    ],
  },
  trabalho_4: {
    pageTitle: 'Não Olhe Para o Céu',
    titleAlign: 'center',
    titleColor: '#FF0000',
    sections: [
      {
        title: '',
        text: 'Desenvolvido em um prazo intenso de apenas três dias, este videoclipe de terror foi produzido inteiramente frame por frame à mão, utilizando o aplicativo Ibis Paint como ferramenta principal de criação. O projeto conta com os direitos autorais do remix "Larping the Rooms", cuja atmosfera sonora guia o ritmo visual da obra e intensifica a construção da narrativa.',
        imageFile: 'poster_nao_olhe_para_o_ceu.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: '4px solid #FF0000',
        textBorder: '4px solid #FF0000',
        textShadow: '6px 6px 0px #FF0000',
      },
      {
        title: '',
        text: 'Toda a direção de arte e estética da animação aposta em uma paleta e ambientação que evocam sensação de frio, desconforto e tensão psicológica. O traço artesanal quadro a quadro reforça a crueza e o suspense da peça, transformando o tempo curto de produção em uma estética visceral e autoral.',
        imageFile: 'slides_APIEX.png',
        content_type: 'image',
        mediaWidth: '535px',
        mediaHeight: 'auto',
        mediaFit: 'contain',
        mediaBorder: 'none',
        textBorder: '4px solid #FF0000',
        textShadow: '6px 6px 0px #FF0000',
      },
    ],
  },
}

const activeTrabalhoId = computed(() => String(route.params.id || ''))
const activeSections = ref([])

const activeTrabalho = computed(() => {
  const config = trabalhoConfigs[activeTrabalhoId.value]
  if (!config) return null
  return {
    ...config,
    sections: activeSections.value,
  }
})

const pageTitle = computed(() => activeTrabalho.value?.pageTitle ?? '')
const pageTitleAlign = computed(() => activeTrabalho.value?.titleAlign ?? 'left')
const pageTitleColor = computed(() => activeTrabalho.value?.titleColor ?? 'var(--color-h1)')

watch(
  activeTrabalhoId,
  async (id) => {
    const config = trabalhoConfigs[id]
    if (!config) {
      activeSections.value = []
      return
    }

    if (animationsEnabled.value && !bgGifSrc.value) {
      bgGifSrc.value = await resolveTrabalhosImg('earthbound-bg-170-169.gif')
    }

    activeSections.value = await Promise.all(
      config.sections.map(async (section) => ({
        ...section,
        image: await resolveTrabalhosImg(section.imageFile),
      }))
    )
  },
  { immediate: true }
)

watch(animationsEnabled, async (enabled) => {
  if (enabled && !bgGifSrc.value && trabalhoConfigs[activeTrabalhoId.value]) {
    bgGifSrc.value = await resolveTrabalhosImg('earthbound-bg-170-169.gif')
  }
})
</script>

<style scoped>
.trabalhos-detailed-view {
  position: relative;
  width: 100%;
  max-width: 100%;
  min-height: 100dvh;
  background-color: #000000;
  overflow: visible;
  overflow-x: clip;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  padding: 30px 0 30px 0;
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

.about-page-container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  gap: clamp(1rem, 2.5vw, 1.5rem);
  overflow: visible;
  box-sizing: border-box;
}

.trabalho-page-title-container {
  width: fit-content;
  max-width: 100%;
  padding: 12px 20px;
  box-sizing: border-box;
}

.trabalho-page-title {
  width: auto;
  margin: 0;
  font-family: var(--font-h1);
  font-size: var(--font-h1-size);
  color: var(--color-h1);
  text-align: left;
}
</style>
