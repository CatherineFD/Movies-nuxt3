export function topKFrequent(words: string[], k: number): string {
	const map = new Map<string, number>();

	words.forEach((item: string) => {
		map.set(item, (map.get(item) || 0) + 1);
	});

	const sorted = Array.from(map.entries()).sort((a, b) => {
		if (b[1] !== a[1]) {
			return b[1] - a[1];
		}
		return a[0].localeCompare(b[0]);
	});

	return sorted.slice(0,k).map((item) => item[0]).join(', ');
}

export const  topKFrequentText = 'export function topKFrequent(words: string[], k: number): string {\n' +
	'\tconst map = new Map<string, number>();\n' +
	'\n' +
	'\twords.forEach((item: string) => {\n' +
	'\t\tmap.set(item, (map.get(item) || 0) + 1);\n' +
	'\t});\n' +
	'\n' +
	'\tconst sorted = Array.from(map.entries()).sort((a, b) => {\n' +
	'\t\tif (b[1] !== a[1]) {\n' +
	'\t\t\treturn b[1] - a[1];\n' +
	'\t\t}\n' +
	'\t\treturn a[0].localeCompare(b[0]);\n' +
	'\t});\n' +
	'\n' +
	'\treturn sorted.slice(0,k).map((item) => item[0]).join(\', \');\n' +
	'}';

export function twoSum(nums: number[], target: number): string {
	const resultMap = new Map();

	for (let i = 0; i < nums.length; i++) {
		if (resultMap.has(target - nums[i])) {
			return String([resultMap.get(target - nums[i]), i]);
		} else {
			resultMap.set(nums[i], i);
		}
	}

	return '';
}

export const twoSumText = 'export function twoSum(nums: number[], target: number): [number, number] {\n' +
	'\tconst resultMap = new Map();\n' +
	'\n' +
	'\tfor (let i = 0; i < nums.length; i++) {\n' +
	'\t\tif (resultMap.has(target - nums[i])) {\n' +
	'\t\t\treturn [resultMap.get(target - nums[i]), i];\n' +
	'\t\t} else {\n' +
	'\t\t\tresultMap.set(nums[i], i);\n' +
	'\t\t}\n' +
	'\t}\n' +
	'\n' +
	'\treturn \'\';\n' +
	'}';
