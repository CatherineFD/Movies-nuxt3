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
					:result-function="item.resultFunction"
					:code="item.runFunctionText"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
import { topKFrequent, topKFrequentText, minTransformOperations, minTransformOperationsText } from '~/utils/tasks/tasks';

const dataTask = reactive([
	{
		id: 1,
		title: 'Задача: Поиск повторяющихся строк',
		condition: 'Дан массив строк — слов. Нужно вернуть K самых часто встречающихся слов. Если частоты совпадают — сортировать слова по алфавиту.',
		dataEntry: 'const words = [`яблоко`, `банан`, `яблоко`, `апельсин`, `банан`, `яблоко`]; const k = 2;',
		dataOutput: '[`яблоко`, `банан`]',
		params: [["яблоко", "банан", "яблоко", "апельсин", "банан", "яблоко"], 2],
		resultFunction: topKFrequent(["яблоко", "банан", "яблоко", "апельсин", "банан", "яблоко"], 2),
		runFunctionText: topKFrequentText,
	},
	{
		id: 2,
		title: 'Задача: Подсчет анаграмм в строке',
		condition: 'Дана строка s, состоящая из слов, разделенных пробелами. Необходимо найти все группы слов, которые являются анаграммами друг друга, и вернуть их в виде массива массивов строк. Слова считаются анаграммами, если они содержат одинаковые символы с одинаковой частотой (регистр букв не учитывается).',
		dataEntry: 's = "cat dog tac god act"',
		dataOutput: '[["cat", "tac", "act"], ["dog", "god"]]',
		params: ["cat dog tac god act"],
		resultFunction: '',
		runFunctionText: topKFrequentText,
	},
	{
		id: 3,
		title: 'Задача: Минимальное количество нажатий для трансформации строки',
		condition: 'Дана строка S (например, "abcde") и целевая строка T (например, "abxde"). Вы можете выполнять следующие операции над строкой S:\n' +
				'\n' +
				'Вставка: Вставить любой символ в любое место строки. Стоимость: 1 нажатие.\n' +
				'Удаление: Удалить любой символ из строки. Стоимость: 1 нажатие.\n' +
				'Замена: Заменить любой символ в строке на другой. Стоимость: 1 нажатие.\n' +
				'Ваша задача — написать функцию на TypeScript, которая принимает две строки, S и T, и возвращает минимальное количество нажатий, необходимое для трансформации строки S в строку T.',
		dataEntry: 'kitten, sitting',
		dataOutput: '3',
		params: ['abc', 'axbc'],
		resultFunction: minTransformOperations('abc', 'axbc' ),
		runFunctionText: minTransformOperationsText,
	}
]);
</script>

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
