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

export interface IRequestFilterFilms {
	idCountry: string
	idGenre: string
	order: string
	type: string
	ratingFrom: number
	ratingTo: number
	yearFrom: number
	yearTo: number
	keyWord: string
	page: number
}
