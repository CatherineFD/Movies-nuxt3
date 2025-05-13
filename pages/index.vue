<script setup lang="ts">
import { apiFilms } from "~/utils/api/films";
import type {IFilm, IFilterRequest} from "~/types/films";

const { $api } = useNuxtApp()
const filmsApi = apiFilms($api)

const films = ref<IFilm[]>([]);
const page = ref<number>(1);

const getFilteredFilms = (data: IFilterRequest):void => {
	filmsApi.getFilteredFilms(
			data.country,
			data.genre,
			data.order,
			data.type,
			data.ratingFrom,
			data.ratingTo,
			data.yearFrom,
			data.yearTo,
	).then(r => {
		films.value = r.items;
	})
};

onMounted(() => {
	filmsApi.get().then((r) => {
		films.value = r.items;
	});
});
</script>

<template>
	<div>
		<filter-panel @update-films="getFilteredFilms"/>
		<div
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

<!--			<base-pagination v-model="page" :total-page="5"/>-->
			
		</div>
	</div>
</template>

<style scoped lang="scss">
.container-films {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
	font-family: "Geologica", Helvetica, Arial, sans-serif;
}
</style>
