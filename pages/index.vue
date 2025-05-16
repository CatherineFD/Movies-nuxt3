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
import type {ISelectedFilter} from "~/types/sort";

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

const getFilteredFilms = (data: ISelectedFilter):void => {
	setTimeout(() => {
		start();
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
		)
				.then(r => {
					films.value = r.items;
					totalPage.value = r.totalPages;
				})
				.finally(() => {
					finish();
				})
	}, 3000);
};

onMounted(() => {
	filter.value.keyWord = search.value;
	getFilteredFilms(filter.value);
});

//TODO вынести в composable или подключить библиотеку
let debounceTimeout: ReturnType<typeof setTimeout> | null = null;

watch(filter, () => {
	page.value = 1;

	if (debounceTimeout) {
		clearTimeout(debounceTimeout);
	}

	debounceTimeout = setTimeout(() => {
		getFilteredFilms(filter.value);
	}, 250);
}, {
	deep: true
});

watch(page, () => {
	if (debounceTimeout) {
		clearTimeout(debounceTimeout);
	}

	debounceTimeout = setTimeout(() => {
		getFilteredFilms(filter.value);
	}, 250);
});
</script>

<style scoped lang="scss"></style>
