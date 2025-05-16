import type {IFilms, IFilm, IFilmImages} from '@/types/films';
import type { IRequestFilter } from '@/types/sort';

export const apiFilms = (api: typeof $fetch) => ({
	getById: (id: string) => api<IFilm>(`/films/${id}`),
	getByIdAward: (id: string) => api<IFilm>(`/films/${id}/awards`),
	getByIdImages: (id: string) => api<IFilmImages>(`/films/${id}/images?type=STILL&page=1`),
	get: () => api<IFilms>('/films'),
	getFilteredFilms: (
		idCountry: string = '',
		idGenre: string = '',
		order: string = '',
		type: string = '',
		ratingFrom: number = 0,
		ratingTo: number = 10,
		yearFrom: number = 1000,
		yearTo: number = 3000,
		keyWord: string = '',
		page: number = 1) =>
		api<IFilms>(`/films?countries=${idCountry}&genres=${idGenre}&order=${order}&type=${type}&ratingFrom=${ratingFrom}&ratingTo=${ratingTo}&yearFrom=${yearFrom}&yearTo=${yearTo}&keyword=${keyWord}&page=${page}`),
	getFilters: () => api<IRequestFilter>('films/filters'),
	//TODO сделать запрос на similars (похожие фильмы)
	//TODO запрос на картинки images
})
