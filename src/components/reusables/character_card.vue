<template>
  <div 
    class="character-card" 
    :class="{ 
      reverse: isReversed && orientation !== 'vertical', 
      'is-vertical': orientation === 'vertical' 
    }"
    @contextmenu="handleContextMenu"
  >
    <div 
      class="image-wrapper"
      :class="{ 'is-border-contained': makeBorderContain }"
      :style="imageWrapperStyle"
      @contextmenu="handleContextMenu"
    >
      <img 
        :src        = "image" 
        :alt        = "name" 
        class       = "character-image" 
        :class      = "{ 'is-border-contained': makeBorderContain }"
        :draggable = "allowDrag"
        @contextmenu= "handleContextMenu"
      />
    </div>

    <div 
      class="character-info"
      :style="{
        backgroundColor : infoBgColor,
        borderColor     : infoBorderColor,
        borderWidth     : infoBorderWidth
      }"
    >
      <h3 :style="{ '--title-font-size': titleFontSize || 'var(--character-card-title-size)' }">
        {{ name }}
      </h3>
      <div class="separator-line"></div>
      <p 
        v-for="(paragraph, index) in descriptionParagraphs" 
        :key="index"
        :style="{ '--body-font-size': bodyFontSize || 'var(--character-card-body-size)' }"
        v-html="paragraph"
      ></p>
    </div>

  </div>
</template>

<script setup>
/**
  * @file character_card.vue
  * @brief Character card component supporting image customization, description paragraphs, 
  *        flexible orientations, configurable dragging, and context menu actions.
  * @displayName Character Card
*/

import { computed } from 'vue';

const props = defineProps({
  /**
    * Character name text content.
    * @public
    */
  name: {
    type    : String,
    required: true
  },
  /**
    * Description text string or an array of description paragraphs.
    * @public
    */
  description: {
    type    : [String, Array],
    required: true
  },
  /**
    * Source URL for the character image asset.
    * @public
    */
  image: {
    type    : String,
    required: true
  },
  /**
    * Font size for the character title (e.g., '2rem', '28px').
    * @public
    */
  titleFontSize: {
    type    : String,
    default : ''
  },
  /**
    * Font size for the description paragraphs (e.g., '1rem', '16px').
    * @public
    */
  bodyFontSize: {
    type    : String,
    default : ''
  },
  /**
    * Font size for the title and body on mobile screens (<= 768px).
    * @public
    */
  mobileFontSize: {
    type    : String,
    default : ''
  },
  /**
    * Controls whether the card layout direction is reversed.
    * @public
    */
  isReversed: {
    type    : Boolean,
    default : false
  },
  /**
    * Layout orientation of the character card (horizontal, vertical).
    * @values horizontal, vertical
    * @public
    */
  orientation: {
    type    : String,
    default : 'horizontal',
    validator: (val) => ['horizontal', 'vertical'].includes(val)
  },
  /**
    * Shape style of the character image wrapper (circle, square).
    * @values circle, square
    * @public
    */
  imageShape: {
    type    : String,
    default : 'square',
    validator: (val) => ['circle', 'square'].includes(val)
  },
  /**
    * Sizes and clips the border around the image's natural aspect ratio when true.
    * @public
    */
  makeBorderContain: {
    type    : Boolean,
    default : false
  },
  /**
    * Background color for the image wrapper container.
    * @public
    */
  imageBgColor: {
    type    : String,
    default : 'transparent'
  },
  /**
    * Outline color for the image wrapper container.
    * @public
    */
  imageOutlineColor: {
    type    : String,
    default : '#000000'
  },
  /**
    * Outline width for the image wrapper container.
    * @public
    */
  imageOutlineWidth: {
    type    : String,
    default : '4px'
  },
  /**
    * Background color for the character info box.
    * @public
    */
  infoBgColor: {
    type    : String,
    default : '#ffffff'
  },
  /**
    * Border color for the character info box (defaults to card color).
    * @public
    */
  infoBorderColor: {
    type    : String,
    default : 'var(--color-primary)'
  },
  /**
    * Border width for the character info box.
    * @public
    */
  infoBorderWidth: {
    type    : String,
    default : '4px'
  },
  /**
    * Custom CSS size (width/height for default mode, or max bound in aspect mode) for the image.
    * @public
    */
  imageSize: {
    type    : String,
    default : '340px'
  },
  /**
    * Scale factor transformation applied to the character image.
    * @public
    */
  imageScale: {
    type    : [Number, String],
    default : 1
  },
  /**
    * Inner padding spacing applied to the character image.
    * @public
    */
  imagePadding: {
    type    : String,
    default : "0 0 70px 0"
  },
  /**
    * Toggles image drag functionality.
    * @public
  */
  allowDrag: {
    type: Boolean,
    default: true
  },
  /**
    * Controls whether the right-click context menu ("Save image as...") is allowed.
    * @public
  */
  allowSaveAs: {
    type: Boolean,
    default: false
  },
  /**
    * Disables text selection across element text/images.
    * @public
  */
  disableSelect: {
    type: Boolean,
    default: false
  }
});

const imageWrapperStyle = computed(() => {
  const base = {
    backgroundColor : props.imageBgColor,
    borderRadius    : props.imageShape === 'circle' ? '50%' : '20px',
    borderColor     : props.imageOutlineColor,
    borderWidth     : props.imageOutlineWidth,
  };

  if (props.makeBorderContain) {
    return {
      ...base,
      display   : 'inline-flex',
      width     : 'auto',
      height    : 'auto',
      maxWidth  : '100%',
    };
  }

  return {
    ...base,
    width     : props.imageSize,
    height    : props.imageSize,
    minWidth  : props.imageSize,
    minHeight : props.imageSize,
    maxWidth  : props.imageSize,
    maxHeight : props.imageSize,
  };
});

/**
  * Computed CSS user-select property value based on selection protection configuration.
  * @private
*/
const userSelectValue = computed(() => (props.disableSelect ? 'none' : 'auto'));

/**
  * Computed mobile font size value with fallback to existing CSS variable.
  * @private
*/
const mobileFontSizeValue = computed(() => props.mobileFontSize || 'var(--character-card-title-size-mobile)');

/**
  * Handles right-click events according to the `allowSaveAs` property configuration.
  * Stops propagation to guarantee element trees do not trigger native context menu.
  * @param {MouseEvent} event - Context menu event instance.
  * @private
*/
const handleContextMenu = (event) => {
  if (!props.allowSaveAs) {
    event.preventDefault();
    event.stopPropagation();
  }
};

/**
  * Computed property that normalizes the description prop into an array.
  * @private
*/
const descriptionParagraphs = computed(() => {
  if (Array.isArray(props.description)) {
    return props.description.filter(p => Boolean(p));
  }
  return props.description ? [props.description] : [];
});
</script>

<style scoped>
.character-card {
  width               : 100%;
  max-width           : 100%;
  min-height          : 80px;
  background          : var(--color-primary);
  border-radius       : 30px;
  padding             : 30px 40px;
  display             : flex;
  align-items         : center;
  gap                 : 40px;
  box-sizing          : border-box;
  overflow            : visible;
  -webkit-user-select : v-bind(userSelectValue);
  -moz-user-select    : v-bind(userSelectValue);
  -ms-user-select     : v-bind(userSelectValue);
  user-select         : v-bind(userSelectValue);
}

.character-card.reverse {
  flex-direction : row-reverse;
}

.character-card.is-vertical {
  flex-direction : column;
  text-align     : center;
}

.image-wrapper {
  flex           : 0 0 auto;
  display        : flex;
  justify-content: center;
  align-items    : center;
  overflow       : visible; 
  aspect-ratio   : 1 / 1;
  margin         : 0 auto;
  border-style   : solid;
  box-sizing     : border-box;
}

.image-wrapper.is-border-contained {
  display        : inline-flex;
  width          : auto;
  height         : auto;
  overflow       : hidden;
  aspect-ratio   : auto;
}

.character-image {
  width               : 100%;
  height              : 100%;
  object-fit          : contain; 
  display             : block;
  transform           : scale(v-bind(imageScale));
  padding             : v-bind(imagePadding);
  -webkit-user-select : v-bind(userSelectValue);
  -moz-user-select    : v-bind(userSelectValue);
  -ms-user-select     : v-bind(userSelectValue);
  user-select         : v-bind(userSelectValue);
}

.character-image.is-border-contained {
  width               : auto;
  height              : auto;
  max-width           : 100%;
  max-height          : v-bind(imageSize);
  object-fit          : contain;
}

.character-card.is-vertical .image-wrapper {
  margin-bottom  : 10px;
}

.character-info {
  flex           : 1.2;
  display        : flex;
  flex-direction : column;
  align-items    : center;
  gap            : 12px;
  background     : #ffffff;
  border-style   : solid;
  border-radius  : 16px;
  padding        : 20px 24px;
  box-sizing     : border-box;
}

.character-card.is-vertical .character-info {
  width          : 100%;
}

.character-info h3 {
  color          : var(--character-card-title-color);
  font-family    : var(--character-card-title-font);
  font-size      : var(--title-font-size, var(--character-card-title-size));
  font-weight    : var(--character-card-title-weight);
  margin         : 0;
  text-align     : center;
}

.separator-line {
  width          : 100%;
  height         : var(--character-card-separator-height);
  background     : var(--character-card-separator-color);
  border-radius  : 2px;
  margin-bottom  : 3px;
}

.character-info p {
  color          : var(--character-card-body-color);
  font-family    : var(--character-card-body-font);
  font-size      : var(--body-font-size, var(--character-card-body-size));
  font-weight    : var(--character-card-body-weight);
  line-height    : var(--character-card-body-line-height);
  margin         : 0;
  text-align     : left;
  width          : 100%;
}

.character-info p :deep(i),
.character-info p :deep(em) {
  font-style     : italic;
}

@media (max-width: 768px) {
  .character-card {
    flex-direction : column !important;
    padding        : 30px 20px;
    gap            : 20px;
  }

  .image-wrapper:not(.is-border-contained) {
    width          : 240px !important;
    height         : 240px !important;
    min-width      : 240px !important;
    min-height     : 240px !important;
    max-width      : 240px !important;
    max-height     : 240px !important;
  }

  .image-wrapper.is-border-contained {
    max-width      : 240px;
    max-height     : 240px;
  }

  .character-image.is-border-contained {
    max-height     : 240px;
  }

  .character-info {
    width          : 100%;
    align-items    : center;
    padding        : 16px;
  }

  .character-info p {
    font-size      : v-bind(mobileFontSizeValue);
    text-align     : center;
  }

  .character-info h3 {
    font-size      : v-bind(mobileFontSizeValue);
  }
}
</style>