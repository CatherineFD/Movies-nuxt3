import type { IFilms, IFilm } from '@/types/films';

export const apiFilms = (api: typeof $fetch) => ({
	getById: (id: string) => api<IFilm>(`/films/${id}`),
	get: () => api<IFilms>('/films'),
	getFilteredFilms: (
		order: string,
		type: string,
		ratingFrom: number,
		ratingTo: number,
		yearFrom: number,
		yearTo: number,
		page: number) =>
		api<IFilms>(`/films?order=${order}&type=${type}&ratingFrom=${ratingFrom}&ratingTo=${ratingTo}&yearFrom=${yearFrom}&yearTo=${yearTo}&page=${page}`),
})
