<template>
	<div>
		<filter-panel/>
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
import {useFilterStore} from "~/store/filter";

const { $api } = useNuxtApp();
const store = useFilterStore();
const { isLoading } = useLoadingIndicator();

const filter = computed(() => store.filterCurrent);

const filmsApi = apiFilms($api);
const page = ref<number>(1);

const filterFlat = computed(() => ({
	country: filter.value.country.value,
	genres: filter.value.genres.value,
	order: filter.value.order.value,
	type: filter.value.type.value,
	ratingFrom: filter.value.rating[0],
	ratingTo: filter.value.rating[1],
	yearFrom: filter.value.years[0],
	yearTo: filter.value.years[1],
	keyWord: filter.value.keyWord,
}));

const { data } = useAsyncData('films',
		() => filmsApi.getFilteredFilms(
				filter.value.country.value,
				filter.value.genres.value,
				filter.value.order.value,
				filter.value.type.value,
				filter.value.rating[0],
				filter.value.rating[1],
				filter.value.years[0],
				filter.value.years[1],
				filter.value.keyWord,
				page.value
		), {watch: [filterFlat, page]})

const films = computed(() => data.value?.items ?? []);

const totalPage = computed(() => data.value?.totalPages ?? 1);

// const getFilteredFilms = (data: ISelectedFilter):void => {
// 	setTimeout(() => {
// 		start();
// 		filmsApi.getFilteredFilms(
// 				data.country.value,
// 				data.genres.value,
// 				data.order.value,
// 				data.type.value,
// 				data.rating[0],
// 				data.rating[1],
// 				data.years[0],
// 				data.years[1],
// 				data.keyWord,
// 				page.value,
// 		).then(r => {
// 			films.value = r.items;
// 			totalPage.value = r.totalPages;
// 		})
// 				.finally(() => {
// 					finish();
// 				})
// 	}, 3000);
// };

// onMounted(() => {
// 	start();
// 	filmsApi.get()
// 			.then((r) => {
// 				films.value = r.items;
// 			})
// 			.finally(() => {
// 				finish();
// 			});
// });

// watch(filter, () => {
// 	page.value = 1;
// 	getFilteredFilms(filter.value);
// }, {
// 	deep: true
// });

// watch(page, () => {
// 	getFilteredFilms(filter.value)
// });
</script>

<style scoped lang="scss"></style>
