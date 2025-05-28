<template>
	<div class="swiper-card">
		<div class="swiper-card__title">{{title}}</div>

		<div ref="swiperEl" class="swiper swiper-card__element">
			<div class="swiper-wrapper ">

				<div
						v-for="card in cards"
						:key="card.filmId"
						class="swiper-slide  swiper-card__slider"
						@click="redirectToFilm(card.filmId)"
				>
					<NuxtPicture
							:src="card.posterUrl"
							:img-attrs="{ class: 'u-img', placeholder: 'film' }"
					/>
				</div>
			</div>

			<div class="swiper-pagination swiper-card__pagination"></div>

			<div class="swiper-button-prev"></div>
			<div class="swiper-button-next"></div>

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

const props = defineProps<{
	cards: ISimilar[],
	title: string,
}>();

const router = useRouter();

const swiperEl = ref<HTMLElement>();
let swiper;

onMounted(() => {
	if (swiperEl.value) {
		swiper = new Swiper(swiperEl.value, {
			modules: [Navigation, Pagination],
			spaceBetween: 10,
			slidesPerView: 4,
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

const redirectToFilm = (id: number) => {
	router.push({path: `/films/${id}`});
};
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
