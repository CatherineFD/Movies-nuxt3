<template>
	<div>
		<filter-panel @update-films="getFilteredFilms"/>
		<Transition name="fade">
			<base-loading v-if="isLoading"/>
			<div v-else>
				<section-films :films="films"/>
				<base-pagination v-if="page <= totalPage" v-model="page" :total-page="totalPage * 10"/>
			</div>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import {useFilterStore} from "~/store/filter";
import { apiFilms } from "~/utils/api/films";
import debounce from 'debounce';
import type {IFilm} from "~/types/api/films/films";

const { $api } = useNuxtApp();
const filmsApi = apiFilms($api);
const store = useFilterStore();
const { start, finish, isLoading } = useLoadingIndicator();
const disableRequest = ref<boolean>(false);

const filter = computed(() => store.filterCurrent);
const {data} = useAsyncData('getFilms',async () => {
	const [film, filters] = await Promise.all([
		filmsApi.get(),
		filmsApi.getFilters(),
	]);

	store.getFilter(filters);

	return { film };
});
const films = ref<IFilm[]>(data.value?.film.items ?? []);
const page = ref<number>(1);
const totalPage = ref<number>(data.value?.film.totalPages ?? 0);

const filmsRequest = computed(() => {
	const data = filter.value;

	return {
		idCountry: data.country === 'all' ? '' : data.country,
		idGenre: data.genres === 'all' ? '' : data.genres,
		order: data.order,
		type: data.type,
		ratingFrom: data.rating[0],
		ratingTo: data.rating[1],
		yearFrom: data.years[0],
		yearTo: data.years[1],
		keyWord: data.keyWord,
		page: page.value,
	};
});

const getFilteredFilms = ():void => {
	start();
	disableRequest.value = true;

	filmsApi.getFilteredFilms(filmsRequest.value)
		.then(r => {
			films.value = r.items;
			totalPage.value = r.totalPages;
		})
		.finally(() => {
			disableRequest.value = false;
			finish();
		})
};

const debouncedGetFilteredFilms = debounce(() => {
	if (disableRequest.value) return;
	getFilteredFilms();
}, 1000);

watch(filmsRequest, (oldValue, newValue) => {

	if (oldValue.page === newValue.page) {
		page.value = 1;
	}
	debouncedGetFilteredFilms();
}, {deep: true});
</script>

<style scoped lang="scss"></style>
