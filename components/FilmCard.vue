<template>
	<div v-if="infoFilm.nameRu" class="film-card">
		<img class="film-card__img" :src="infoFilm.posterUrl" alt="">

		<div class="film-card__text">
			<p class="film-card__name">{{infoFilm.nameRu}}</p>

			<div class="film-card__genres">
				<p
					v-for="genre in infoFilm.genres"
					:key="genre.genre"
					class="film-card__genre"
				>{{genre.genre}}</p>
			</div>
		</div>

	</div>
</template>

<script setup lang="ts">
import type { IFilm } from '@/types/films';

const props = defineProps<{ infoFilm: IFilm }>();
</script>

<style scoped lang="scss">
$b: '.film-card';

#{$b} {
	max-width: 100%;
	padding: 15px;
	border-radius: rem(22px);
	background-color: #CCC;
	color: $black-true;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	cursor: pointer;
	transition: all 0.3s ease-out;

	&:hover {
		transform: scale(1.05);
		box-shadow: 0 0 20px 0 $white-true;
	}

	&__img {
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		object-position: top;
		border-radius: rem(15px);
		margin-bottom: rem(15px);
	}

	&__name {
		font-size: rem(20px);
		line-height: 100%;
		margin-bottom: rem(10px);
		font-weight: 600;
	}

	&__genres {
		font-size: rem(16px);
		line-height: 100%;
		display: flex;
		align-items: center;
	}

	&__genre {
		background-color: $black-true;
		border-radius: rem(5px);
		color: $white-true;
		padding: rem(4px);

		&:has(+ p) {
			margin-right: rem(4px);
		}
	}
}
</style>
