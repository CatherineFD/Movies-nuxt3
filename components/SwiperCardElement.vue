<script setup lang="ts">
import type {ISimilar} from "~/types/films";

const props = defineProps<{
	element: ISimilar
}>();

const hover = ref<boolean>(false);
</script>

<template>
	<div
			class="swiper-card-element"
			@mouseenter="hover = true"
			@mousedown="hover = false"
	>
		<NuxtPicture
				:src="element.posterUrl"
				:img-attrs="{ class: 'u-img', placeholder: 'film' }"
		/>
		<Transition name="slide-fade">
			<div
					v-if="hover"
					class="swiper-card-element__hovered absolute top-0 left-0 w-full h-full flex flex-col justify-end"

			>
				{{ element.nameRu }}
				   {{hover}}
			</div>
		</Transition>
	</div>
</template>

<style scoped lang="scss">
$b: '.swiper-card-element';

#{$b} {
	&__hovered {
		background-color: $bg-main-18;
		font-size: rem(20px);
		padding: rem(20px);
	}
}
</style>
