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

	const countries: ISort[] = requestCountries.countries.map((item: IRequestFilterCountry) => {
		return {value: String(item.id), label: item.country};
	});

	const genres: ISort[] = requestCountries.genres.map((item: IRequestFilterGenre) => {
		return {value: String(item.id), label: item.genre}
	});

	return { counties: countries, genres: genres }
}
