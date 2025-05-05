import type { IFilms, IFilm } from '@/types/films';

export const apiFilms = (api: typeof $fetch) => ({
	getById: (id: string) => api<IFilm>(`/films/${id}`),
	get: () => api<IFilms>('/films')
})
