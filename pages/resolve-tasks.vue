<script setup lang="ts">
import { topKFrequent, topKFrequentText } from '~/utils/tasks/tasks';

const dataTask = reactive([
	{
		title: 'Задача: Поиск повторяющихся строк',
		condition: 'Дан массив строк — слов. Нужно вернуть K самых часто встречающихся слов. Если частоты совпадают — сортировать слова по алфавиту.',
		dataEntry: 'const words = [`яблоко`, `банан`, `яблоко`, `апельсин`, `банан`, `яблоко`]; const k = 2;',
		dataOutput: '[`яблоко`, `банан`]',
		params: [["яблоко", "банан", "яблоко", "апельсин", "банан", "яблоко"], 2],
		runFunction: topKFrequent ,
		runFunctionText: topKFrequentText,
	},
	{
		title: 'Задача: Подсчет анаграмм в строке',
		condition: 'Дана строка s, состоящая из слов, разделенных пробелами. Необходимо найти все группы слов, которые являются анаграммами друг друга, и вернуть их в виде массива массивов строк. Слова считаются анаграммами, если они содержат одинаковые символы с одинаковой частотой (регистр букв не учитывается).',
		dataEntry: 's = "cat dog tac god act"',
		dataOutput: '[["cat", "tac", "act"], ["dog", "god"]]',
		params: ["cat dog tac god act"],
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
