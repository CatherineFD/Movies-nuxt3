import type { NitroFetchRequest, $Fetch } from 'nitropack';

export const apiFilms = <T>(fetch: $Fetch<T, NitroFetchRequest>) => ({
	get: async () => fetch('api'),
})
