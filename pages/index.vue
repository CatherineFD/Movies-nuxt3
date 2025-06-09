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
//TODO сортировка импортов
import { apiFilms } from "~/utils/api/films";
import type {IFilm} from "~/types/api/films/films";
import {useFilterStore} from "~/store/filter";
import {RequestFilter} from '@/types/filter';
import debounce from 'debounce';

const { $api } = useNuxtApp();
const store = useFilterStore();
const { start, finish, isLoading } = useLoadingIndicator();

const filter = computed(() => store.filterCurrent);

const filmsApi = apiFilms($api);
const films = ref<IFilm[]>([]);
const page = ref<number>(1);
const totalPage = ref<number>(1);

const getFilteredFilms = ():void => {
	start();
	const data = new RequestFilter(filter.value, page.value);
	filmsApi.getFilteredFilms(data)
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
	start();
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
