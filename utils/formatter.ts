import type {IRequestFilter, IRequestFilterCountry, ISort, IRequestFilterGenre} from '@/types/filter';

export function formatterAge(age: string | undefined): string {
	return age ? age.replace(/[a-zA-Z]+/, '') : '';
}

export function formatterJoinString(words: string[] | undefined): string {
	return words ? words.join(', ') : '';
}

interface IFormatterFilters {
	counties: ISort[],
	genres: ISort[]
}

function isValidRequestFilter(input: unknown): input is IRequestFilter {
	return (
		input != null &&
		typeof input === 'object' &&
		Array.isArray((input as any).countries) &&
		Array.isArray((input as any).genres)
	);
}

export function formatterRequestToDataFilters(requestCountries: unknown): IFormatterFilters {

	if (!isValidRequestFilter(requestCountries)) {
		return { counties: [{ value: 'all', label: 'Все страны' }], genres: [{ value: 'all', label: 'Все жанры' }] };
	}

	const countries: ISort[] = [
		{ value: 'all', label: 'Все страны' },
		...requestCountries.countries.map((item: IRequestFilterCountry) => ({
			value: String(item.id),
			label: item.country
		}))
	];

	const genres: ISort[] = [
		{ value: 'all', label: 'Все жанры' },
		...requestCountries.genres.map((item: IRequestFilterGenre) => ({
			value: String(item.id),
			label: item.genre
	}))];

	return { counties: countries, genres: genres }
}

export function formatterObjectToArray<T>(array: T[] | undefined, key: keyof T): string[] {
	return array ? array.map(item => String(item[key])) : [];
}
