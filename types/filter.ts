import type {ISort} from "~/types/sort";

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

export class Filter implements IFilter{
	countries: ISort[];
	genres: ISort[];
	order: ISort[];
	type:  ISort[];
	ratingFrom: number;
	ratingTo: number;
	yearFrom: number;
	yearTo: number;
	keyWord: string;

	constructor() {
		this.countries = [];
		this.genres = [];
		this.order = [
			{value: 'RATING', label: 'По рейтингу'},
			{value: 'NUM_VOTE', label: 'По количеству голосов'},
			{value: 'YEAR', label: 'По году'}
		];
		this.type = [
			{value: 'FILM', label: 'Фильм'},
			{value: 'TV_SHOW', label: 'Тв шоу'},
			{value: 'TV_SERIES', label: 'Сериал'},
			{value: 'MINI_SERIES', label: 'Мини-сериал'},
			{value: 'ALL', label: 'Сбросить'},
		];
		this.ratingFrom = 0;
		this.ratingTo = 10;
		this.yearFrom = 1000;
		this.yearTo = 3000;
		this.keyWord = 'word';
	}
}

export class SelectedFilter {
	country: string;
	genres: string;
	order: Order;
	type: Type;
	rating: [number, number];
	years: [number, number];
	keyWord: string;

	constructor() {
		this.country = DEFAULT_FILTER.country;
		this.genres = DEFAULT_FILTER.genres;
		this.order = DEFAULT_FILTER.order;
		this.type = DEFAULT_FILTER.type;
		this.rating = DEFAULT_FILTER.rating;
		this.years = DEFAULT_FILTER.years;
		this.keyWord = DEFAULT_FILTER.keyWord;
	}

	clearFilter() {
		this.country = DEFAULT_FILTER.country;
		this.genres = DEFAULT_FILTER.genres;
		this.order = DEFAULT_FILTER.order;
		this.type = DEFAULT_FILTER.type;
		this.rating = DEFAULT_FILTER.rating;
		this.years = DEFAULT_FILTER.years;
		this.keyWord = DEFAULT_FILTER.keyWord;
	}
}
