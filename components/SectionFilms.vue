<script setup lang="ts">
import type {IFilm} from "~/types/api/films/films";
const props = defineProps<{
	films: IFilm[]
}>();
</script>

<template>
	<section
			class="u-block-container bg--background"
	>
		<div v-if="films.length">
			<h1>Фильмы</h1>
			<div class="container-films">
				<film-card
						v-for="elem in films"
						:key="elem.kinopoiskId"
						:info-film="elem"
				/>
			</div>
		</div>
		<div v-else class="s-films__empty">
			<h1 class="s-films__title">Пустая кинолента!</h1>
			<p class="s-films__subtitle">Попробуйте другой жанр или название.</p>
		</div>
	</section>
</template>

<style scoped lang="scss">
$b: '.s-films';

#{$b} {

	&__empty {
		padding-top: rem(100px);
		display: flex;
		justify-content: center;
		flex-direction: column;
		text-align: center;
	}

	&__subtitle {
		font-size: rem(30px);
		margin-top: rem(20px);
	}
}
.container-films {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
	font-family: "Geologica", Helvetica, Arial, sans-serif;
}
</style>
