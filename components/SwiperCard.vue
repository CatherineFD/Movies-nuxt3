<template>
	<div class="swiper-card">
		<div class="swiper-card__title">{{title}}</div>

		<div ref="swiperElement" class="swiper swiper-card__element">
			<div class="swiper-wrapper ">

				<NuxtLink
						v-for="card in cards"
						:key="card.filmId"
						class="swiper-slide  swiper-card__slider"
						:to="redirectToFilm(card.filmId)"
				>
					<NuxtPicture
							:src="card.posterUrl"
							:img-attrs="{ class: 'u-img', placeholder: 'film' }"
					/>
				</NuxtLink>
			</div>

			<div ref="paginationEl" class="swiper-pagination swiper-card__pagination"/>

			<div ref="btnPrevEl" class="swiper-button-prev"/>
			<div ref="btnNextEl" class="swiper-button-next"/>

		</div>
	</div>
</template>

<script setup lang="ts">
import Swiper from 'swiper';
import {Navigation, Pagination} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type {ISimilar} from "~/types/api/films/films";

defineProps<{
	cards: ISimilar[],
	title: string,
}>();

const swiperEl = useTemplateRef<HTMLElement>('swiperElement');
const paginationEl = useTemplateRef<HTMLElement>('paginationEl');
const swiperBtnNextEl = useTemplateRef<HTMLElement>('btnNextEl');
const swiperBtnPrevEl = useTemplateRef<HTMLElement>('btnPrevEl');

const swiperInstance = shallowRef<Swiper | null>();

const destroySlider = () => {
	swiperInstance.value?.destroy();
	swiperInstance.value = null;
};

const redirectToFilm = (id: number) => `/films/${id}`;

onMounted(() => {
	if (swiperEl.value) {
		swiperInstance.value = new Swiper(swiperEl.value, {
			modules: [Navigation, Pagination],
			spaceBetween: 10,
			slidesPerView: 4,
			pagination: {
				el: paginationEl.value,
				clickable: true,
			},
			navigation: {
				nextEl: swiperBtnNextEl.value,
				prevEl: swiperBtnPrevEl.value,
			},
		});
	}
});

onBeforeUnmount(() => {
	destroySlider();
});
</script>

<style lang="scss">
$b: '.swiper-card';

#{$b} {
	overflow-x: hidden;
	user-select: none;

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
