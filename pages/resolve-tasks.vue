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
import { topKFrequent, topKFrequentText, twoSum, twoSumText } from '~/utils/tasks/tasks';
import { hasUniqueChars, hasUniqueCharsText, firstUniqueWord, firstUniqueWordText } from '~/utils/tasks/uniqueChars';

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
		title: 'Задача: Сумма чисел по заданному массиву',
		condition: 'Дан массив чисел. Нужно вернуть индексы двух чисел, сумма которых равна заданному числу target.',
		dataEntry: 'twoSum([2, 7, 11, 15], 9);',
		dataOutput: '[0, 1]',
		params: [[2, 7, 11, 15], 9],
		resultFunction: twoSum([2, 7, 11, 15], 9),
		runFunctionText: twoSumText,
	},
	{
		id: 3,
		title: 'Задача: Уникальные символы',
		condition: 'Напиши функцию, которая принимает строку и возвращает true, если все символы в строке уникальны (не повторяются), и false в противном случае.',
		dataEntry: 'uniqueChars("abcd")',
		dataOutput: 'true',
		params: ["abcd"],
		resultFunction: hasUniqueChars("abcd"),
		runFunctionText: hasUniqueCharsText,
	},
	{
		id: 4,
		title: 'Задача: Первое неповторяющееся слово',
		condition: 'Напиши функцию, которая находит первое слово, которое встречается только один раз в строке. Слова разделены пробелами. Возвращай слово в том виде, как оно было написано (регистр сохраняется). Если такого слова нет — верни пустую строку "".',
		dataEntry: 'firstUniqueWord("This is a test This is only a test")',
		dataOutput: 'only',
		params: ["Only This is a test This is a test"],
		resultFunction: firstUniqueWord("Only This is a test This is a test"),
		runFunctionText: firstUniqueWordText,
	},
	{
		id: 5,
		title: 'Задача: Самая длинная подстрока без повторяющихся символов',
		condition: 'Напиши функцию, которая находит длину самой длинной подстроки (не слова!), в которой все символы уникальны.',
		dataEntry: 'longestUniqueSubstring("abcabcbb")',
		dataOutput: '3 (abc)',
		params: ["abcabcbb"],
		resultFunction: firstUniqueWord("Only This is a test This is a test"),
		runFunctionText: firstUniqueWordText,
	},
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
