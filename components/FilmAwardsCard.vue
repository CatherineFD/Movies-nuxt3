<script setup lang="ts">
import type {IAwards} from '@/types/api/films/films';
const props = defineProps<{
	award: IAwards
}>();
</script>

<template>
	<div class="film-awards-card flex justify-between">
		<div>
			<h4 class="film-awards-card__title">
				{{award.name}}, {{award.year}}
			</h4>

			<p class="film-awards-card__text">
				Номинация: {{award.nominationName}}
			</p>
		</div>

		<img :src="award?.imageUrl" alt="">
	</div>
</template>

<style scoped lang="scss">
$b: '.film-awards-card';

#{$b} {
	position: relative;
	margin-bottom: rem(30px);

	&__title {
		font-size: rem(30px);
		line-height: rem(40px);
	}

	&__text {
		font-size: rem(20px);
		line-height: rem(30px);
	}
}
</style>
