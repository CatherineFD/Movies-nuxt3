export interface IFilms {
	total: number,
	totalPages: number,
	items: IFilm[]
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
	ratingImdb: number,
	year: number,
	type: string,
	posterUrl: string,
	posterUrlPreview: string,
}

export interface ICountry {
	country: string
}

export interface IGenres {
	genre: string
}
