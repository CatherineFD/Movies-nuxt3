<template>
	<div class="swiper-card">
		<div class="swiper-card__title">{{title}}</div>

		<div ref="swiperEl" class="swiper swiper-card__element">
			<div class="swiper-wrapper ">

				<component
						:is="component"
						v-for="card in cards"
						:key="card.filmId"
						class="swiper-slide  swiper-card__slider"
						:to="`/films/${card.filmId}`"
				>
					<NuxtPicture
							:src="card.posterUrl"
							:img-attrs="{ class: 'u-img', placeholder: 'film' }"
					/>
				</component>
			</div>

			<div class="swiper-pagination swiper-card__pagination"/>

			<div class="swiper-button-prev"/>
			<div class="swiper-button-next"/>

		</div>
	</div>
</template>

<script setup lang="ts">
import Swiper from 'swiper';
import {Navigation, Pagination} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type {IImage, ISimilar} from "~/types/api/films/films";

const props = withDefaults(defineProps<{
	cards?: ISimilar[],
	images?: IImage[],
	title: string,
	component?: string,
	link?: string,
}>(), {
	component: 'div',
	link: '',
});

const swiperEl = ref<HTMLElement>();
let swiper;

const countSliders = computed(() => props.component ? 1 : 4 )

onMounted(() => {
	if (swiperEl.value) {
		swiper = new Swiper(swiperEl.value, {
			modules: [Navigation, Pagination],
			spaceBetween: 10,
			slidesPerView: countSliders.value,
			pagination: {
				el: '.swiper-pagination',
				clickable: true,
			},
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
		});
	}
});
</script>

<style lang="scss">
$b: '.swiper-card';

#{$b} {
	overflow-x: hidden;

	&__element {
		 overflow: visible;
	}

	&__title {
		padding-bottom: rem(10px);
		margin-bottom: rem(20px);
		border-bottom: 2px solid $bg-accent;
		font-size: rem(40px);
		font-weight: 700;
		text-transform: uppercase;
	}
}
</style>
