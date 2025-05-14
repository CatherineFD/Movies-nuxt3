<template>
	<div>
		<filter-panel @update-films="getFilteredFilms"/>
		<section-films :films="films"/>
		<base-pagination v-model="page" :total-page="50"/>
	</div>
</template>

<script setup lang="ts">
import { apiFilms } from "~/utils/api/films";
import type {IFilm, IFilterRequest} from "~/types/films";

const { $api } = useNuxtApp();

const filmsApi = apiFilms($api);
const films = ref<IFilm[]>([]);
const page = ref<number>(1);

const getFilteredFilms = (data: IFilterRequest):void => {
	setTimeout(() => {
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
	}, 3000);
};

onMounted(() => {
	filmsApi.get().then((r) => {
		films.value = r.items;
	});
});
</script>

<style scoped lang="scss"></style>
