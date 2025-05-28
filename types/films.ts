export interface IResponsePage<T> {
	total: number,
	totalPages: number,
	items: T[]
}

export interface IFilm {
	kinopoiskId: number,
	imdbId: string,
	nameRu: string,
	nameEn: string,
	nameOriginal: string,
	countries: ICountry[],
	genres: IGenres[],
	ratingKinopoisk: number,
	ratingKinopoiskVoteCount: number,
	ratingImdb: number,
	year: number,
	type: string,
	posterUrl: string,
	posterUrlPreview: string,
	"kinopoiskHDId": string,
	"coverUrl": string,
	"logoUrl": string,
	"reviewsCount": number,
	"ratingGoodReview": number,
	"ratingGoodReviewVoteCount": number,
	"ratingImdbVoteCount": number,
	"ratingFilmCritics": number,
	"ratingFilmCriticsVoteCount": number,
	"ratingAwait": number,
	"ratingAwaitCount": number,
	"ratingRfCritics": number,
	"ratingRfCriticsVoteCount": number,
	"webUrl": string,
	"filmLength":  number,
	"slogan": string,
	"description": string,
	"shortDescription": string,
	"editorAnnotation": string,
	"isTicketsAvailable": boolean,
	"productionStatus": string,
	"ratingMpaa": string,
	"ratingAgeLimits": string,
	"hasImax": boolean,
	"has3D": boolean,
	"lastSync": string,
	"startYear":  number,
	"endYear":  number,
	"serial": boolean,
	"shortFilm": boolean,
	"completed": boolean,
}

export interface IImage {
	imageUrl: string,
	previewUrl: string,
}

export interface ICountry {
	country: string
}

export interface IGenres {
	genre: string
}

export interface IFilterRequest {
	country: string,
	genre: string,
	order: string,
	type: string,
	ratingFrom: number,
	ratingTo: number,
	yearFrom: number,
	yearTo: number,
}

export interface IResponseArray<T> {
	total: number,
	items: T[]
}

export interface IAwards {
	name: string,
	win: boolean,
	imageUrl: string,
	nominationName: string,
	year: number,
	persons?: IAwardsPerson[]
}

export interface ISimilar {
	filmId: 301,
	nameRu: string,
	nameEn: string,
	nameOriginal: string,
	posterUrl: string,
	posterUrlPreview: string,
	relationType: string,
}

export interface IAwardsPerson {
	kinopoiskId: number,
	webUrl?: string,
	nameRu?: string,
	nameEn?: string,
	sex?: string,
	posterUrl?: string,
	growth?: number,
	birthday?: string,
	death?: string,
	age?: number,
	birthplace?: string,
	deathplace?: string,
	profession?: string,
}
