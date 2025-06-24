<template>
	<div class="swiper-image">
		<div class="swiper-image__title">{{title}}</div>

		<div ref="swiperElement" class="swiper">
			<div class="swiper-wrapper ">

				<div
						v-for="image in imagesFilm"
						:key="image.imageUrl"
						class="swiper-slide  swiper-image__slider">
					<NuxtPicture
							:src="image.imageUrl"
							:img-attrs="{ class: 'u-img', placeholder: 'film' }"
					/>
				</div>
			</div>

			<div ref="paginationEl" class="swiper-pagination swiper-image__pagination"/>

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
import type {IImage} from "~/types/api/films/films";

defineProps<{
	imagesFilm: IImage[],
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

onMounted(() => {
	if (swiperEl.value) {
		swiperInstance.value = new Swiper(swiperEl.value, {
			modules: [Navigation, Pagination],
			spaceBetween: 10,
			autoHeight: true,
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
$b: '.swiper-image';

#{$b} {
	overflow: hidden;
	user-select: none;

	&__title {
		font-size: rem(50px);
		line-height: rem(60px);
		padding-bottom: rem(10px);
		margin-bottom: rem(30px);
		border-bottom: 2px solid $bg-accent;
	}

	&__slider {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		aspect-ratio: 798 / 533;
		overflow: hidden;
	}

	&__pagination {
		margin-top: rem(20px);
		bottom: rem(0px);
	}

	picture {
		width: 100%;
	}
}

.swiper {
	overflow: visible;
	padding-bottom: rem(70px);
}

.swiper-pagination-bullet {
	background: $text-main-18;
}

.swiper-pagination-bullet-active {
	background: $bg-accent;
}

.swiper-button-next,
.swiper-button-prev {
	color: $bg-accent;
	top: rem(-70px);

	&::after {
		height: rem(30px);
		font-size: rem(40px);
	}
}

.swiper-button-prev {
	right: rem(50px);
	left: auto;
}
</style>
