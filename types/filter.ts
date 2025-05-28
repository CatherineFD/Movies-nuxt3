export interface IFilter {
	countries: ISort[],
	genres: ISort[],
	order: ISort[],
	type:  ISort[],
	ratingFrom: number,
	ratingTo: number,
	yearFrom: number,
	yearTo: number,
	keyWord: string,
}

export interface ISort {
	value: string,
	label: string,
}

export enum Order {
	YEAR = 'YEAR',
	NUM_VOTE = 'NUM_VOTE',
	RATING = 'RATING',
}

export enum Type {
	ALL = 'ALl',
	MINI_SERIES = 'MINI_SERIES',
	TV_SERIES = 'TV_SERIES',
	TV_SHOW = 'TV_SHOW',
	FILM = 'FILM',
}

export interface ISelectedFilter {
	country: string,
	genres: string,
	order: Order,
	type:  Type,
	rating: [number, number],
	years: [number, number],
	keyWord: string,
}

export const DEFAULT_FILTER: ISelectedFilter = {
	country: 'all',
	genres: 'all',
	order: Order.RATING,
	type: Type.FILM,
	rating: [0, 10],
	years:[1920, 2050],
	keyWord: '',
};

export interface IRequestFilter {
	genres: IRequestFilterGenre[],
	countries: IRequestFilterCountry[]
}

export interface IRequestFilterGenre {
	id: number, genre: string
}

export interface IRequestFilterCountry {
	id: number, country: string
}

export class RequestFilter {
	idCountry: string = '';
	idGenre: string = '';
	order: string = '';
	type: string = '';
	ratingFrom: number = 0;
	ratingTo: number = 10;
	yearFrom: number = 1000;
	yearTo: number = 3000;
	keyWord: string = '';
	page: number = 1;

	constructor(data: ISelectedFilter, page: number) {
		if (!data) {
			this.idCountry = '';
			this.idGenre = '';
			this.order = '';
			this.type = '';
			this.ratingFrom = 0;
			this.ratingTo = 10;
			this.yearFrom = 1000;
			this.yearTo = 3000;
			this.keyWord = '';
			this.page = 1;
		}

		this.idCountry = data.country === 'all' ? '' : data.country;
		this.idGenre = data.genres === 'all' ? '' : data.genres;
		this.order = data.order;
		this.type = data.type;
		this.ratingFrom = data.rating[0];
		this.ratingTo = data.rating[1];
		this.yearFrom = data.years[0];
		this.yearTo = data.years[1];
		this.keyWord = data.keyWord;
		this.page = page;
	}
}
