export function topKFrequent(words: string[], k: number): string[] {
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

	return sorted.slice(0,k).map((item) => item[0]);
}

export const  topKFrequentText = 'export function topKFrequent(words: string[], k: number): string[] {\n' +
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
	'\treturn sorted.slice(0,k).map((item) => item[0]);\n' +
	'}';
