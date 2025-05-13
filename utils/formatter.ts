import type {IRequestFilter, IRequestFilterCountry, ISort, IRequestFilterGenre} from '@/types/sort';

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

export function formatterRequestToDataFilters(requestCountries: IRequestFilter | undefined | null): IFormatterFilters {
	if (!requestCountries) return {counties: [], genres: []};

	const countries: ISort[] = [
		{ value: ' ', label: 'все страны' },
		...requestCountries.countries.map((item: IRequestFilterCountry) => ({
			value: String(item.id),
			label: item.country
		}))
	];

	const genres: ISort[] = [
		{ value: ' ', label: 'все жанры' },
		...requestCountries.genres.map((item: IRequestFilterGenre) => ({
			value: String(item.id),
			label: item.genre
	}))];

	return { counties: countries, genres: genres }
}
