export function formatterAge(age: string | undefined): string {
	return age ? age.replace(/[a-zA-Z]+/, '') : '';
}

export function formatterJoinString(words: string[] | undefined): string {
	return words ? words.join(', ') : '';
}
