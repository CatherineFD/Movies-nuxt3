export interface ISort {
	value: number | string,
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
