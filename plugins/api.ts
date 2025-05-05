import { defineNuxtPlugin, useRuntimeConfig } from '#imports';

export default defineNuxtPlugin(() => {
	const {
		public: { apiBase, apiKey},
	} = useRuntimeConfig();

	const api = $fetch.create({
		baseURL: apiBase,
		...({
				headers: {
					'X-API-KEY': apiKey,
					'Content-Type': 'application/json',
				},
			})
	});

	return {
		provide: {
			api,
		},
	};
});
