<script setup lang="ts">
import BaseSlider from "~/components/Base/BaseSlider.vue";
import { useFilterStore } from '@/store/filter';
import { DEFAULT_FILTER } from '@/utils/constants';

const store = useFilterStore();

const filterValue = computed(() => store.filterCurrent);
const sortData = computed(() => store.sortData);

const clearFilter = (): void => {
	store.clearFilter();
};
</script>

<template>
<div class="filter-panel ">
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

		<base-slider
				v-model="filterValue.rating"
				:min-value="DEFAULT_FILTER.rating[0]"
				:max-value="DEFAULT_FILTER.rating[1]"
				:label="'Рейтинг'"
		/>

		<base-slider
				v-model="filterValue.years"
				:min-value="DEFAULT_FILTER.years[0]"
				:max-value="DEFAULT_FILTER.years[1]"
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
	background: $bg-main;
	z-index: 10;


	&__content {
		box-shadow: 0 1px 10px $bg-accent,
		0 1px 5px $bg-accent-18;
		border-radius: rem(15px);
		font-size: rem(26px);
		padding: rem(15px);
		margin-top: rem(20px);

		> :not(:last-child) {
			margin-bottom: rem(20px);
		}
	}
}

.button__icon {
	margin-left: rem(10px);
}
</style>
