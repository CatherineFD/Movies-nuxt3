<script setup lang="ts">
import type {IFilter, ISelectedFilter} from '@/types/sort';
import { apiFilms } from "@/utils/api/films";
import BaseSlider from "~/components/BaseSlider.vue";
import { formatterRequestToDataFilters } from '@/utils/formatter';

const { $api } = useNuxtApp();
const filmsApi = apiFilms($api);

const emit = defineEmits(['update-films']);

const { data } = await useAsyncData(() => filmsApi.getFilters());

const defaultFilter = ref<ISelectedFilter>({
	country: {value: '', label: 'все'},
	genres: {value: '', label: 'Драма'},
	order: {value: '', label: 'По рейтингу'},
	type: {value: '', label: 'Фильм'},
	ratingFrom: 0,
	ratingTo: 10,
	yearFrom: 1920,
	yearTo: 2050,
	keyWord: '',
});


const sortData = ref<IFilter>({
	countries: [{value: '', label: 'Все'}],
	genres: [{value: '', label: 'Все'}],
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
});

const filterValue = ref<ISelectedFilter>({ ...defaultFilter.value });

const ratingSlider = ref<number[]>([defaultFilter.value.ratingFrom, defaultFilter.value.ratingTo]);
const yearSlider = ref<number[]>([defaultFilter.value.yearFrom, defaultFilter.value.yearTo]);

const getFilteredFilms = ():void => {
	setTimeout(() => {
		emit('update-films', {
			country: filterValue.value.country?.value,
			genre: filterValue.value.genres?.value,
			order: filterValue.value.order?.value,
			type: filterValue.value.type?.value,
			ratingFrom: filterValue.value.ratingFrom,
			ratingTo: filterValue.value.ratingTo,
			yearFrom: filterValue.value.yearFrom,
			yearTo: filterValue.value.yearTo,
		});
	}, 3000);
};

const clearFilter = (): void => {
	filterValue.value = { ...defaultFilter.value };
};

watch(
		filterValue,
		() => { getFilteredFilms() },
		{ deep: true }
);

watch(ratingSlider, () => {
	filterValue.value.ratingFrom = ratingSlider.value[0];
	filterValue.value.ratingTo = ratingSlider.value[1];
})

watch(yearSlider, () => {
	filterValue.value.yearFrom = yearSlider.value[0];
	filterValue.value.yearTo = yearSlider.value[1];
})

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
		<base-input
				v-model="filterValue.keyWord"
				:placeholder="'Ключевое слово...'"
				:label="'Поиск по ключевому слову'"
		/>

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

<!--		<base-select-->
<!--				v-model="filterValue.country"-->
<!--				:options="sortData.countries"-->
<!--		/>-->

<!--		<base-select-->
<!--				v-model="filterValue.genres"-->
<!--				:options="sortData.genres"-->
<!--		/>-->

<!--		<base-select-->
<!--				v-model="filterValue.order"-->
<!--				:options="sortData.order"-->
<!--		/>-->

<!--		<base-select-->
<!--				v-model="filterValue.type"-->
<!--				:options="sortData.type"-->
<!--		/>-->
		<base-slider
				v-model="ratingSlider"
				:min-value="defaultFilter.ratingFrom"
				:max-value="defaultFilter.ratingTo"
				:label="'Рейтинг'"
		/>

		<base-slider
				v-model="yearSlider"
				:min-value="defaultFilter.yearFrom"
				:max-value="defaultFilter.yearTo"
				:label="'Год'"
		/>
		
	</div>
</div>
</template>

<style scoped lang="scss">
$b: '.filter-panel';

#{$b} {
	position: absolute;
	left: 0;
	right: 0;
	max-width: 250px;
	width: 100%;
	height: 100%;
	padding-top: rem(20px);
	padding-left: rem(20px);
	padding-right: rem(20px);
	background-color: $bg-main;
	z-index: 10;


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
