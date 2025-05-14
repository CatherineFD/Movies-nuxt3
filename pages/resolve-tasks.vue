<script setup lang="ts">
import { topKFrequent, topKFrequentText } from '~/utils/tasks/tasks';

const dataTask = reactive([
	{
		title: 'Задача 1. Поиск повторяющихся строк',
		condition: 'Дан массив строк — слов. Нужно вернуть K самых часто встречающихся слов. Если частоты совпадают — сортировать слова по алфавиту.',
		dataEntry: 'const words = [`яблоко`, `банан`, `яблоко`, `апельсин`, `банан`, `яблоко`]; const k = 2;',
		dataOutput: '[`яблоко`, `банан`]',
		params: [["яблоко", "банан", "яблоко", "апельсин", "банан", "яблоко"], 2],
	}
]);

</script>

<template>
	<div>
		<div
			v-for="item in dataTask"
			:key="item.title"
		>
			<task-item
					:title="item.title"
					:condition="item.condition"
					:data-entry="item.dataEntry"
					:data-output="item.dataOutput"
					:params="item.params"
					:run-function="topKFrequent"
					:code="topKFrequentText"
			/>
		</div>
	</div>
</template>

<style scoped lang="scss">
$b: '.resolve-tasks';

#{$b} {
	position: relative;
	padding-bottom: rem(30px);

	&__title {
		font-size: rem(24px);
		line-height: rem(28px);
		margin-bottom: rem(15px);
	}

	&__condition {
		font-size: rem(16px);
		line-height: rem(20px);
		margin-bottom: rem(15px);
	}

	&__code {
		background-color: #4a4a4a;
		padding: rem(2px) rem(4px);
		font-family: monospace;
		border-radius: rem(4px);
		font-size: rem(16px);
		line-height: rem(20px);
		display: flex;
		margin-bottom: rem(15px);
	}
}
</style>
