export interface ISort {
	value: string,
	label: string,
}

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
	page: number,
}

export interface ISelectedFilter {
	country: ISort,
	genres: ISort,
	order: ISort,
	type:  ISort,
	ratingFrom: number,
	ratingTo: number,
	yearFrom: number,
	yearTo: number,
	keyWord: string,
	page: number,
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

