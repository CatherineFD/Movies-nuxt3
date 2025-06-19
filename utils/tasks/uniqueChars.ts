export function hasUniqueChars(str: string): string {
	const workStr = str.toLowerCase().split('');
	const mapStr = new Set(workStr);

	return String(workStr.length === mapStr.size);
}

export const hasUniqueCharsText = 'export function uniqueChars(str: string): boolean {\n' +
	'\tconst workStr = str.toLowerCase().split(\'\');\n' +
	'\tconst mapStr = new Set(workStr);\n' +
	'\n' +
	'\treturn workStr.length === mapStr.size;\n' +
	'}';

export function firstUniqueWord(str: string): string {
	const arrayFromStr = str.toLowerCase().split(' ');
	const arrayResult = str.split(' ');

	for (let i = 0; i < arrayFromStr.length; i++) {
		const currentElem = arrayFromStr[i];
		if (arrayFromStr.indexOf(currentElem) === arrayFromStr.lastIndexOf(currentElem)) {
			return arrayResult[i];
		}
	}

	return '';
}

export const firstUniqueWordText = 'export function firstUniqueWord(str: string): string {\n' +
	'\tconst arrayFromStr = str.toLowerCase().split(\' \');\n' +
	'\tconst arrayResult = str.split(\' \');\n' +
	'\n' +
	'\tfor (let i = 0; i < arrayFromStr.length; i++) {\n' +
	'\t\tconst currentElem = arrayFromStr[i];\n' +
	'\t\tif (arrayFromStr.indexOf(currentElem) === arrayFromStr.lastIndexOf(currentElem)) {\n' +
	'\t\t\treturn arrayResult[i];\n' +
	'\t\t}\n' +
	'\t}\n' +
	'\n' +
	'\treturn \'\';\n' +
	'}';

export function longestUniqueSubstring(s: string): string {
	

	return '';
}
