<template>
	<div>
		<filter-panel @update-films="getFilteredFilms"/>
		<section-films :films="films"/>
		<base-pagination v-model="page" :total-page="50"/>
	</div>
</template>

<script setup lang="ts">
import { apiFilms } from "~/utils/api/films";
import type {IFilm} from "~/types/films";
import {useFilterStore} from "~/store/filter";
import type {ISelectedFilter} from "~/types/sort";

const { $api } = useNuxtApp();

const store = useFilterStore();

const filter = computed(() => store.filterCurrent);

const filmsApi = apiFilms($api);
const films = ref<IFilm[]>([]);
const page = ref<number>(1);

const getFilteredFilms = (data: ISelectedFilter):void => {
	setTimeout(() => {
		filmsApi.getFilteredFilms(
				data.country.value,
				data.genres.value,
				data.order.value,
				data.type.value,
				data.rating[0],
				data.rating[1],
				data.years[0],
				data.years[1],
				data.keyWord,
				page.value,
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

watch(filter, () => {
	page.value = 1;
	getFilteredFilms(filter.value);
}, {
	deep: true
});

watch(page, () => {
	getFilteredFilms(filter.value)
});
</script>

<style scoped lang="scss"></style>
