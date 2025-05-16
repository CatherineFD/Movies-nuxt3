<template>
	<div>
		<filter-panel @update-films="getFilteredFilms"/>
		<Transition name="fade">
			<base-loading v-if="isLoading"/>
			<div v-else>
				<section-films :films="films"/>
				<base-pagination v-if="page < totalPage" v-model="page" :total-page="totalPage * 10"/>
			</div>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import { apiFilms } from "~/utils/api/films";
import type {IFilm} from "~/types/films";
import {useFilterStore} from "~/store/filter";
import debounce from 'debounce';

const { $api } = useNuxtApp();
const store = useFilterStore();
const { start, finish, isLoading } = useLoadingIndicator();
const route = useRoute();

const filter = computed(() => store.filterCurrent);
const search = ref<string>(
		Array.isArray(route.query.search)
		? route.query.search[0] || ''
		: route.query.search || ''
);

const filmsApi = apiFilms($api);
const films = ref<IFilm[]>([]);
const page = ref<number>(1);
const totalPage = ref<number>(1);

const getFilteredFilms = ():void => {
	start();
	filmsApi.getFilteredFilms(
				filter.value.country === 'all' ? '' : filter.value.country,
				filter.value.genres === 'all' ? '' : filter.value.genres,
				filter.value.order,
				filter.value.type,
				filter.value.rating[0],
				filter.value.rating[1],
				filter.value.years[0],
				filter.value.years[1],
				filter.value.keyWord,
				page.value,
	)
		.then(r => {
			films.value = r.items;
			totalPage.value = r.totalPages;
		})
		.finally(() => {
			finish();
		})
};

const debouncedGetFilteredFilms = debounce(() => {
	getFilteredFilms();
}, 1000);

onMounted(() => {
	filter.value.keyWord = search.value;
	getFilteredFilms();
});

watch(filter, () => {
	page.value = 1;
	debouncedGetFilteredFilms();
}, {deep: true});

watch(page, () => {
	debouncedGetFilteredFilms();
});
</script>

<style scoped lang="scss"></style>
