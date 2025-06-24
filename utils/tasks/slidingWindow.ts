export function longestUniqueSubstring(s: string): string {
	let maxLength = 0;
	let start = 0;
	const seen = new Map<string, number>();

	for (let end = 0; end < s.length; end++) {
		const char = s[end];

		if (seen.has(char) && seen.get(char)! >= start) {
			start = seen.get(char)! + 1;
		}

		seen.set(char, end);
		maxLength = Math.max(maxLength, end - start + 1);
	}

	return String(maxLength);
}

export const longestUniqueSubstringText = 'export function longestUniqueSubstring(s: string): number {\n' +
	'\tlet maxLength = 0;\n' +
	'\tlet start = 0;\n' +
	'\tconst seen = new Map<string, number>();\n' +
	'\n' +
	'\tfor (let end = 0; end < s.length; end++) {\n' +
	'\t\tconst char = s[end];\n' +
	'\n' +
	'\t\tif (seen.has(char) && seen.get(char)! >= start) {\n' +
	'\t\t\tstart = seen.get(char)! + 1;\n' +
	'\t\t}\n' +
	'\n' +
	'\t\tseen.set(char, end);\n' +
	'\t\tmaxLength = Math.max(maxLength, end - start + 1);\n' +
	'\t}\n' +
	'\n' +
	'\treturn maxLength;\n' +
	'}';

export function maxSumSubarray(arr: number[], k: number): string {
	let maxResult = 0;
	let bestStart = 0;

	for(let i = 0; i < k; i++) {
		maxResult += arr[i];
	}

	for(let i = k; i < arr.length; i++) {
		const currentMax = maxResult - arr[i - k] + arr[i];
		if (currentMax > maxResult) {
			maxResult = currentMax;
			bestStart = i - k + 1;
		}
	}

	return String(arr.slice(bestStart, bestStart + k));
}

export const maxSumSubarrayText = 'export function maxSumSubarray(arr: number[], k: number): number[] {\n' +
	'\tlet maxResult = 0;\n' +
	'\tlet bestStart = 0;\n' +
	'\n' +
	'\tfor(let i = 0; i < k; i++) {\n' +
	'\t\tmaxResult += arr[i];\n' +
	'\t}\n' +
	'\n' +
	'\tfor(let i = k; i < arr.length; i++) {\n' +
	'\t\tconst currentMax = maxResult - arr[i - k] + arr[i];\n' +
	'\t\tif (currentMax > maxResult) {\n' +
	'\t\t\tmaxResult = currentMax;\n' +
	'\t\t\tbestStart = i - k + 1;\n' +
	'\t\t}\n' +
	'\t}\n' +
	'\n' +
	'\treturn arr.slice(bestStart, bestStart + k);\n' +
	'}';

export function longestSubstringKUnique(str: string, k: number): string {
	let resultMap = new Map<string, number>();
	let countUnique = 0;
	//
	// for (let end = 0; end < str.length; end++ ) {
	// 	let char = str[end];
	// 	if (!resultMap.has(char) && countUnique < k) {
	// 		resultMap.set(char, end);
	// 		countUnique++;
	// 	} else {
	// 		resultMap.set(arrayFromStr[end], resultMap.get(arrayFromStr[end]) + 1);
	// 	}
	// }
	return '';
}
