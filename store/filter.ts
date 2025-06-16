import {defineStore} from 'pinia'
import type {ISelectedFilter, IFilter, IRequestFilter} from '@/types/filter';
import {DEFAULT_FILTER} from "@/utils/constants";
import {apiFilms} from '@/utils/api/films';
import {formatterRequestToDataFilters} from "~/utils/formatter";

export const useFilterStore = defineStore('filter', () => {
	const { $api } = useNuxtApp();
	const filmsApi = apiFilms($api);

	const filterCurrent = ref<ISelectedFilter>(DEFAULT_FILTER);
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
	});
	//TODO getData, вместо useAsyncData, записывает сами данные в store

	const { data } = useAsyncData('filters', () => filmsApi.getFilters())
	const getFilter = (dataFilter: IRequestFilter) => {
		const responseFilter = formatterRequestToDataFilters(dataFilter);
		sortData.value = {
			...sortData.value,
			countries: [...responseFilter.counties],
			genres: [...responseFilter.genres],
		};
	}

	const clearFilter = () => {
		filterCurrent.value = { ...DEFAULT_FILTER};
	}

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

	return {
		filterCurrent,
		sortData,
		clearFilter,
		getFilter
	}
})
