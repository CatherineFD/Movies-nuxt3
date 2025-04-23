<script setup lang="ts">
import {useAsyncData} from "#app";
import { apiFilms } from "~/utils/api/films";

const { $api } = useNuxtApp();

// const data = await useAsyncData(() => api.films.getById(301))
const { data } = useAsyncData(() => apiFilms($api).get());
const films = computed(() => data.value ?? null);

onMounted(() => {
	console.log(data);
})
</script>

<template>
<div class="u-block-container">
	<h1>Фильмы</h1>
	<div class="container-films">
		<film-card v-for="elem in films?.items" :key="elem.kinopoiskId" :info-film="elem"/>
	</div>
</div>
</template>

<style scoped lang="scss">
.container-films {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20px;
}
</style>
