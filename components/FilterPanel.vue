<script setup lang="ts">
import type {IFilter, IRequestFilter, ISelectedFilter} from '@/types/sort';
import { apiFilms } from "@/utils/api/films";
import BaseSlider from "~/components/BaseSlider.vue";
import { formatterRequestToDataFilters } from '@/utils/formatter';

const { $api } = useNuxtApp();
const filmsApi = apiFilms($api);

const { data } = await useAsyncData(() => filmsApi.getFilters());

const responseFilter = formatterRequestToDataFilters(data.value);
console.log(responseFilter)

const defaultFilter = ref<ISelectedFilter>({
	country: {value: '0', label: 'все'},
	genres: {value: '1', label: 'Драма'},
	order: {value: 'RATING', label: 'По рейтингу'},
	type: {value: 'FILM', label: 'Фильм'},
	ratingFrom: 0,
	ratingTo: 0,
	yearFrom: 0,
	yearTo: 0,
	keyWord: '',
	page: 0
});


const sortData = ref<IFilter>({
	countries: [],
	genres: [],
	order: [
		{value: 'RATING', label: 'По рейтингу'},
		{value: 'NUM_VOTE', label: 'По количеству голосов'},
		{value: 'YEAR', label: 'По году'}
	],
	type:  [
		{value: 'FILM', label: 'Фильм'},
		{value: 'TV_SHOW', label: 'Тв шоу'},
		{value: 'TV_SERIES', label: 'Сериал'},
		{value: 'MINI_SERIES', label: 'Мини-сериал'},
		{value: 'ALL', label: 'Сбросить'},
	],
	ratingFrom: 0,
	ratingTo: 10,
	yearFrom: 1000,
	yearTo: 3000,
	keyWord: 'word',
	page: 1
});


const filterValue = ref<ISelectedFilter>({ ...defaultFilter.value });

const getFilteredFilms = ():void => {
	filmsApi.getFilteredFilms(
			filterValue.value.order.value,
			filterValue.value.type.value,
			filterValue.value.ratingFrom,
			filterValue.value.ratingTo,
			filterValue.value.yearFrom, filterValue.value.yearTo, filterValue.value.page
	).then(r => {
		console.log(r);
	})
};

const clearFilter = (): void => {
	filterValue.value = { ...defaultFilter.value };
};

watch(
		filterValue,
		() => {
			console.log(filterValue.value);
			getFilteredFilms();
		},
		{ deep: true }
);

watchEffect(() => {
	if (data.value) {
		const responseFilter = formatterRequestToDataFilters(data.value);
		sortData.value = {
			...sortData.value,
			countries: [...responseFilter.counties],
			genres: [...responseFilter.genres],
		};
	}
});

</script>

<template>
<div class="filter-panel bg-green-200">
	<div>
		<base-button @click="clearFilter">
			Сбросить все

			<IconClose
					class="button__icon z-1 w-0.5 ml-1"
					name="close"
					tag="span"
			/>
		</base-button>
	</div>
	<div class="filter-panel__content">
<!--		<USelect-->
<!--				v-model="filterValue.country"-->
<!--				:items="sortData.countries"-->
<!--				class="w-full rounded-lg bg-gray-100 text-sm"-->
<!--		/>-->
		<base-select
				v-model="filterValue.country"
				:options="sortData.countries"
		/>

		<base-select
				v-model="filterValue.genres"
				:options="sortData.genres"
		/>

		<base-select
				v-model="filterValue.order"
				:options="sortData.order"
		/>

		<base-select
				v-model="filterValue.type"
				:options="sortData.type"
		/>

<!--		<base-input-->
<!--				v-model="filterValue.ratingFrom"-->
<!--				:placeholder="'рейтинг от'"-->
<!--		/>-->

<!--		<base-input-->
<!--				v-model="filterValue.ratingTo"-->
<!--				:placeholder="'рейтинг до'"-->
<!--		/>-->

<!--		<base-input-->
<!--				v-model="filterValue.yearFrom"-->
<!--				:placeholder="'года от'"-->
<!--		/>-->

<!--		<base-input-->
<!--				v-model="filterValue.yearTo"-->
<!--				:placeholder="'года до'"-->
<!--		/>-->
		<base-slider
				v-model="filterValue.ratingFrom"
				:min-value="sortData.ratingFrom"
				:max-value="sortData.ratingTo"
		/>
	</div>
</div>
</template>

<style scoped lang="scss">
$b: '.filter-panel';

#{$b} {
	position: fixed;
	left: 0;
	right: 0;
	max-width: 250px;
	width: 100%;
	height: 100%;
	padding-top: rem(20px);
	padding-left: rem(20px);
	padding-right: rem(20px);


	&__content {
		box-shadow: 0 1px 10px $bg-accent,
		0 1px 5px $bg-accent-18;
		border-radius: rem(15px);
		font-size: rem(26px);
		height: 100%;
		padding: rem(15px);
		margin-top: rem(20px);

		> * :not(:last-child) {
			margin-bottom: rem(20px);
		}
	}
}

.button__icon {
	margin-left: rem(10px);
}
</style>
