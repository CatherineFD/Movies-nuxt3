import type { NitroFetchRequest, $Fetch } from 'nitropack';
import type { IFilms, IFilm } from '@/types/films';

export const apiFilms = <T>(fetch: $Fetch<T, NitroFetchRequest>) => ({
	getById: (id: string) => fetch<IFilm>(`/films/${id}`),
	get: () => fetch<IFilms>('/films')
})
