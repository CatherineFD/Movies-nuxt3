import type { NitroFetchRequest, $Fetch } from 'nitropack';
import type { IFilms } from '@/types/films';

export const apiFilms = <T>(fetch: $Fetch<T, NitroFetchRequest>) => ({
	getById: (id: number) => fetch(`/films/${id}`),
	get: () => fetch<IFilms>('/films')
})
