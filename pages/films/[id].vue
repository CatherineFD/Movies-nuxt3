<script setup lang="ts">
import FilmAwardsCard from "~/components/FilmAwardsCard.vue";
import SwiperCard from "~/components/SwiperCard.vue";
import { useAsyncData } from "#app";
import {apiFilms} from "~/utils/api/films";
import {formatterAge, formatterObjectToArray} from "~/utils/formatter";


const route = useRoute();

const { $api } = useNuxtApp()
const filmsApi = apiFilms($api)
const id = computed(() => route.params.id as string);

const { data } = await useAsyncData('filmWithExtras', async () => {
	const [film, awards, images, similars] = await Promise.all([
		filmsApi.getById(id.value),
		filmsApi.getByIdAward(id.value),
		filmsApi.getByIdImages(id.value),
		filmsApi.getByIdSimilar(id.value),
	]);

	return { film, awards, images, similars };
});

const film = computed(() => data.value?.film);
const awards = computed(() => data.value?.awards.items);
const awardShow = computed(() => awards.value?.slice(0, 3));
const images = computed(() => data.value?.images.items);
const similars = computed(() => data.value?.similars.items);
</script>

<template>
	<section class="u-block-container s-films">
		<div class="s-films__content">
			<div class="s-films__img-container">
				<NuxtPicture
						:src="film?.posterUrl"
						:img-attrs="{ class: 'u-img s-films__img', placeholder: 'preview' }"
				/>
			</div>

			<div class="s-films__info">
				<h1 class="s-films__title">{{ film?.nameRu }} ({{film?.year}})</h1>

				<span v-if="film?.ratingAgeLimits" class="s-films__age-limit">{{formatterAge(film?.ratingAgeLimits)}}+</span>

				<h3 class="s-films__subtitle">О фильме</h3>
				<div>
					<div class="s-films__detailed-info detailed-row">
						<p class="detailed-row__name">Страна</p>

						<p class="detailed-row__value">
							{{ formatterObjectToArray(film?.countries, 'country').join(', ') }}
						</p>
					</div>

					<div class="s-films__detailed-info detailed-row">
						<p class="detailed-row__name">Жанр</p>

						<p class="detailed-row__value">
							{{ formatterObjectToArray(film?.genres, 'genre').join(', ') }}
						</p>
					</div>

					<div v-if="film?.slogan" class="s-films__detailed-info detailed-row">
						<p class="detailed-row__name">Слоган</p>

						<p class="detailed-row__value detailed-row__value_slogan">
							&#171; {{ film?.slogan }} &#187;
						</p>
					</div>

					<div v-if="film?.filmLength" class="s-films__detailed-info detailed-row">
						<p class="detailed-row__name">Время</p>

						<p class="detailed-row__value">
							{{ film?.filmLength }} мин.
						</p>
					</div>

				</div>
			</div>
		</div>

		<div class="s-films__description">
			<h2 class="s-films__title">Описание</h2>
			<p class="s-films__description">{{ film?.description }}</p>
		</div>

		<div>
			<base-swiper
					:title="'Кадры со съемок'"
					:images="images ?? []"
			/>
		</div>

		<div>
			<swiper-image
					:title="'Кадры со съемок'"
					:images-film="images ?? []"
			/>
		</div>

		<div v-if="awardShow && awardShow?.length > 0">
			<div class="s-films__description">
				<h2 class="s-films__title">Награды</h2>
			</div>

			<div class="s-films__awards">
				<div
						v-for="award in awardShow"
						:key="award.name"
				>
					<film-awards-card :award="award"/>
				</div>
			</div>
		</div>

		<div v-if="similars && similars?.length > 0">
			<swiper-card
					:cards="similars ?? []"
					:title="'Похожие'"
			/>
		</div>
	</section>
</template>

<style lang="scss">
$b: '.s-films';

#{$b} {
	position: relative;
	padding-bottom: rem(100px);

	&__content {
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		padding-bottom: rem(40px);
		border-bottom: 2px solid $bg-accent;
	}

	&__img {
		border-radius: rem(22px);
	}

	&__img-container {
		max-width: rem(500px);
		width: 100%;
		margin-right: rem(40px);
	}

	&__info {
		display: flex;
		flex-direction: column;

		& > :not(:last-child) {
			margin-bottom: rem(15px);
		}
	}

	&__title {
		font-size: rem(40px);
		font-weight: 700;
		text-transform: uppercase;
	}

	&__age-limit {
		font-size: rem(18px);
		font-weight: 400;
	}

	&__subtitle {
		font-size: rem(32px);
		font-weight: 700;
		margin-top: rem(30px);
	}

	&__detailed-info {
		font-size: rem(22px);
		font-weight: 400;
		display: flex;
		align-items: center;
	}

	&__description {
		font-size: rem(16px);
		font-weight: 400;
		line-height: 1.2;
		margin-top: rem(20px);
		margin-bottom: rem(40px);
	}

	&__awards {
		font-size: rem(20px);

		img	{
			max-height: rem(300px);
		}
	}
}

.detailed-row {
	align-items: flex-start;
	margin-bottom: rem(15px);

	&__name {
		min-width: rem(200px);
	}

	&__value {
		text-transform: capitalize;

		&_slogan {
			font-size: rem(14px);
			font-style: italic;
			opacity: 0.9;
		}
	}
}
</style>
