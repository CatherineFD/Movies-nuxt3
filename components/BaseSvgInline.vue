<template>
  <component
    :is="tag"
    :class="[
      'nova-svg-inline relative',
      tag === 'span' ? 'inline-block align-middle' : 'block',
      {
        'nova-svg-inline_decor': decor,
        [`nova-svg-inline_dir-${dir}`]: dir,
        [`nova-svg-inline_flip-${flip}`]: flip,
        [`nova-svg-inline_name-${name}`]: name,
        'aspect-square': square,
      },
    ]"
    v-bind="attrs"
  >
    <component :is="icon" v-if="icon" />
    <slot v-else />
  </component>
</template>

<script lang="ts" setup>
import { useAttrs } from '#imports';

export interface INovaSvgInlineProps {
  decor?: boolean;
  dir?: 'up' | 'right' | 'down' | 'left';
  flip?: 'horizontal' | 'vertical';
  icon?: object;
  name?: string;
  square?: boolean;
  tag?: string;
}

const attrs = useAttrs();

withDefaults(defineProps<INovaSvgInlineProps>(), {
  decor: true,
  dir: undefined,
  flip: undefined,
  icon: undefined,
  name: undefined,
  square: true,
  tag: 'div',
});
</script>

<style lang="scss">
$b: '.nova-svg-inline';

#{$b} {
  &_decor {
    svg {
      @apply pointer-events-none select-none;
    }
  }

  &_dir {
    &-up svg {
      @apply rotate-0;
    }

    &-right svg {
      @apply rotate-90;
    }

    &-down svg {
      @apply rotate-180;
    }

    &-left svg {
      @apply -rotate-90;
    }
  }

  &_flip {
    &-horizontal svg {
      transform: scale(-1) rotateX(180deg);
    }

    &-vertical svg {
      transform: scale(-1) rotateY(180deg);
    }
  }

  &_name {
    &-arrow-footer {
      @apply aspect-[135/95];
    }

    &-logo {
      @apply aspect-[88/23];
    }

    &-logo-footer {
      @apply aspect-[1920/480];
    }

    &-logo-split {
      @apply aspect-[1434/1735];
    }

    &-slash {
      @apply aspect-[16/24];
    }
  }

  svg {
    @apply absolute inset-0 transform;
    transform-origin: 50% 50%;
  }
}
</style>
