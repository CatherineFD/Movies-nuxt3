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

interface ISelectedFilter {
	country: number,
	genres: number,
	order: string,
	type:  string,
	ratingFrom: number,
	ratingTo: number,
	yearFrom: number,
	yearTo: number,
	keyWord: string,
	page: number,
}

interface ISort {
	value: number | string,
	label: string,
}

const sortData = ref<IFilter>({
	countries: [{value: 0, label: 'все'},{value: 1, label: 'США'}, {value: 2, label: 'США'}],
	genres: [{value: 1, label: 'Драма'}, {value: 2, label: 'Комедия'}],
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

const filterValue = ref<ISelectedFilter>({
	country: 0,
	genres: 0,
	order: '',
	type: '',
	ratingFrom: 0,
	ratingTo: 0,
	yearFrom: 0,
	yearTo: 0,
	keyWord: '',
	page: 0
});
</script>

<template>
<div class="filter-panel">
	<div>
		<base-button>
			Сбросить все

			<IconClose
					class="the-header__logo z-1 w-22 h-full"
					name="close"
					tag="span"
			/>
		</base-button>
	</div>
	<div class="filter-panel__content">
		<USelect
				v-model="filterValue.country"
				:items="sortData.countries"
				class="w-full rounded-lg bg-gray-100 text-sm"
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
	background-color: #333333BF;
	width: 100%;
	height: 100%;
	padding-top: rem(20px);
	padding-left: rem(20px);


	&__content {
		box-shadow: 0 1px 10px rgba(209, 169, 84, 0.55),
		0 1px 5px rgba(209, 169, 84, 0.18);
		border-radius: rem(15px);
		font-size: rem(26px);
		height: 100%;
		padding: rem(15px);
		margin-top: rem(20px);
	}
}
</style>
