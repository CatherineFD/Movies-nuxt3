<script setup lang="ts">

interface IFilter {
	countries: ISort[],
	genres: ISort[],
	order: ISort[],
	type:  ISort[],
	ratingFrom: number,
	ratingTo: number,
	yearFrom: number,
	yearTo: number,
	keyWord: string,
	page: number,
}

interface ISort {
	value: number | string,
	name: string,
}

const sortData: IFilter = reactive({
	countries: [{value: 1, name: 'США'}, {value: 2, name: 'США'}],
	genres: [{value: 1, name: 'Драма'}, {value: 2, name: 'Комедия'}],
	order: [
		{value: 'RATING', name: 'По рейтингу'},
		{value: 'NUM_VOTE', name: 'По количеству голосов'},
		{value: 'YEAR', name: 'По году'}
	],
	type:  [
		{value: 'FILM', name: 'Фильм'},
		{value: 'TV_SHOW', name: 'Тв шоу'},
		{value: 'TV_SERIES', name: 'Сериал'},
		{value: 'MINI_SERIES', name: 'Мини-сериал'},
		{value: 'ALL', name: 'Сбросить'},
	],
	ratingFrom: 0,
	ratingTo: 10,
	yearFrom: 1000,
	yearTo: 3000,
	keyWord: 'word',
	page: 1
});
</script>

<template>
<div class="filter">

</div>
</template>

<style scoped lang="scss">
$b: '.filter';

#{$b} {
	position: fixed;
	left: 0;
	right: 0;
	max-width: 300px;
	background-color: #CCC;
	width: 100%;
	height: 100%;
}
</style>
