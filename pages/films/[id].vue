<script setup lang="ts">
import { useAsyncData } from "#app";
import {apiFilms} from "~/utils/api/films";
import {formatterAge} from "~/utils/formatter";

const route = useRoute();

const { $api } = useNuxtApp()
const filmsApi = apiFilms($api)
const id = computed(() => route.params.id as string);
const { data } = await useAsyncData(
		`film${id.value}`,
		() => filmsApi.getById(id.value));
const film = computed(() => data.value);
// const showFullDescription = ref<boolean>(false);

definePageMeta({
	layout: 'detailed',
})
</script>

<template>
	<section class="u-block-container s-films">
		<div class="s-films__content">
			<div class="s-films__img">
				<img
					:src="film?.posterUrl"
					alt="photo"
					class="u-img"
				>
			</div>

			<div class="s-films__info">
				<h1 class="s-films__title">{{ film?.nameRu }} ({{film?.year}})</h1>

				<span class="s-films__age-limit">{{formatterAge(film?.ratingAgeLimits)}}+</span>

				<h3 class="s-films__subtitle">О фильме</h3>
				<div>
<!--					<film-card-detailed-info :title="''" :value="film?.countries"  />-->
					<div class="s-films__detailed-info">
						<p>Страна</p>

						<p
								v-for="(item, index) in film?.countries"
								:key="index"
						>
							{{ item.country }}
						</p>
					</div>

				</div>
			</div>
		</div>

		<div>
			<h2 class="s-films__title">Описание</h2>
			<p class="s-films__description">{{ film?.shortDescription }}</p>
		</div>
	</section>
</template>

<style scoped lang="scss">
$b: '.s-films';

#{$b} {
	position: relative;

	&__content {
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
	}

	&__img {
		max-width: rem(500px);
		border-radius: rem(15px);
		margin-right: rem(40px);

		img {
			border-radius: rem(15px);
		}
	}

	&__info {
		display: flex;
		flex-direction: column;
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
		font-size: rem(15px);
		font-weight: 400;
		line-height: 1.2;
	}
}
</style>
