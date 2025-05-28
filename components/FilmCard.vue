<template>
	<NuxtLink
		v-if="infoFilm.nameRu"
		:to="redirectTo"
	>
		<div class="film-card w-full rounded-sm flex flex-col justify-between cursor-pointer h-full">
			<NuxtPicture
					:src="infoFilm.posterUrl"
					:img-attrs="{ class: 'film-card__img', placeholder: 'film' }"
			/>

			<div class="film-card__text">
				<p class="film-card__name">{{infoFilm.nameRu}}</p>

				<div class="film-card__genres flex items-center flex-wrap">
					<p
						v-for="genre in infoFilm.genres"
						:key="genre.genre"
						class="film-card__genre"
					>{{genre.genre}}</p>
				</div>
			</div>
		</div>
	</NuxtLink>
</template>

<script setup lang="ts">
import type { IFilm } from '@/types/api/films/films';

const props = defineProps<{ infoFilm: IFilm }>();

const redirectTo = computed(() => `/films/${props.infoFilm.kinopoiskId}`);
</script>

<style lang="scss">
$b: '.film-card';

#{$b} {
	padding: rem(15px);
	border: 1px $bg-accent solid;
	color: $text-main;
	transition: all 0.3s ease-out;

	&:hover {
		transform: scale(1.02);
		box-shadow: 0 1px 3px $bg-accent, 0 1px 2px $bg-accent-18;
	}

	&__img {
		width: 100%;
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
