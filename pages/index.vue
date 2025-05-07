<script setup lang="ts">
import {useAsyncData} from "#app";
import { apiFilms } from "~/utils/api/films";

const { $api } = useNuxtApp()
const filmsApi = apiFilms($api)

// const data = await useAsyncData(() => api.films.getById(301))
const { data } = useAsyncData(() => filmsApi.get());
const films = computed(() => data.value ?? null);

onMounted(() => {
 
})
</script>

<template>
	<div>
		<filter-panel/>
		<div class="u-block-container bg--background">
			<h1>Фильмы</h1>
			<div class="container-films">
				<film-card
					v-for="elem in films?.items"
					:key="elem.kinopoiskId"
					:info-film="elem"
				/>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.container-films {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
	font-family: "Geologica", Helvetica, Arial, sans-serif;
}
</style>
