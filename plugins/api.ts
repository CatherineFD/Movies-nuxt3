import { defineNuxtPlugin, useRuntimeConfig } from '#imports';

export default defineNuxtPlugin(() => {
	const {
		public: { apiBase},
	} = useRuntimeConfig();

	const api = $fetch.create({
		baseURL: apiBase,
		...(import.meta.server
			? {
				headers: {
					'X-API-KEY': 'c3f7701e-8138-4975-9422-4ee77aedce63',
					'Content-Type': 'application/json',
				},
			}
			: {})
	});

	return {
		provide: {
			api,
		},
	};
});
