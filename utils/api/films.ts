import type { NitroFetchRequest, $Fetch } from 'nitropack';
import type { IFilms, IFilm } from '@/types/films';

export const apiFilms = <T>(fetch: $Fetch<T, NitroFetchRequest>) => ({
	getById: (id: string) =>
		fetch<IFilm>(`/films/${id}`, {
			method: 'GET',
			headers: {
				'X-API-KEY': 'c3f7701e-8138-4975-9422-4ee77aedce63',
				'Content-Type': 'application/json'
			}
		}),
	get: () =>
		fetch<IFilms>('/films', {
			method: 'GET',
			headers: {
				'X-API-KEY': 'c3f7701e-8138-4975-9422-4ee77aedce63',
				'Content-Type': 'application/json'
			}
		})
})
