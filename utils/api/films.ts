import type { IFilm, ISimilar, IImage, IAwards} from '@/types/api/films/films';
import type {IResponsePage, IResponseArray} from '@/types/api/response';
import type { IRequestFilter } from '@/types/filter';

export const apiFilms = (api: typeof $fetch) => ({
	getById: (id: string) => api<IFilm>(`/films/${id}`),
	getByIdAward: (id: string) => api<IResponseArray<IAwards>>(`/films/${id}/awards`),
	getByIdImages: (id: string) => api<IResponsePage<IImage>>(`/films/${id}/images?type=STILL&page=1`),
	getByIdSimilar: (id: string) => api<IResponseArray<ISimilar>>(`/films/${id}/similars`),
	get: () => api<IResponsePage<IFilm>>('/films'),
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
		api<IResponsePage<IFilm>>(`/films?countries=${idCountry}&genres=${idGenre}&order=${order}&type=${type}&ratingFrom=${ratingFrom}&ratingTo=${ratingTo}&yearFrom=${yearFrom}&yearTo=${yearTo}&keyword=${keyWord}&page=${page}`),
	getFilters: () => api<IRequestFilter>('films/filters'),
})
