<script setup lang="ts">
import type {IFilm} from "~/types/films";
const props = defineProps<{
 films: IFilm[]
}>();
</script>

<template>
	<section
			v-if="films.length"
			class="u-block-container bg--background"
	>

		<h1>Фильмы</h1>
		<div class="container-films">
			<film-card
					v-for="elem in films"
					:key="elem.kinopoiskId"
					:info-film="elem"
			/>
		</div>
	</section>
</template>

<style scoped lang="scss">
.container-films {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
	font-family: "Geologica", Helvetica, Arial, sans-serif;
}
</style>
