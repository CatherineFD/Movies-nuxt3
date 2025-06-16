import type { IFilm, ISimilar, IImage, IAwards} from '@/types/api/films/films';
import type {IResponsePage, IResponseArray} from '@/types/api/response';
import type {IRequestFilter, IRequestFilterFilms} from '@/types/filter';

export const apiFilms = (api: typeof $fetch) => ({
	getById: (id: string) => api<IFilm>(`/films/${id}`),
	getByIdAward: (id: string) => api<IResponseArray<IAwards>>(`/films/${id}/awards`),
	getByIdImages: (id: string) => api<IResponsePage<IImage>>(`/films/${id}/images?type=STILL&page=1`),
	getByIdSimilar: (id: string) => api<IResponseArray<ISimilar>>(`/films/${id}/similars`),
	get: () => api<IResponsePage<IFilm>>('/films'),
	getFilteredFilms: (data: IRequestFilterFilms) =>
		api<IResponsePage<IFilm>>(`/films?countries=${data.idCountry}&genres=${data.idGenre}&order=${data.order}&type=${data.type}&ratingFrom=${data.ratingFrom}&ratingTo=${data.ratingTo}&yearFrom=${data.yearFrom}&yearTo=${data.yearTo}&keyword=${data.keyWord}&page=${data.page}`),
	getFilters: () => api<IRequestFilter>('films/filters'),
})
