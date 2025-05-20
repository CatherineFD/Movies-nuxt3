<script setup lang="ts">

const props = defineProps<{
	minValue: number, maxValue: number,
	label: string,
}>();

const model = defineModel<number[]>();
</script>

<template>
	<div class="base-slider">
		<label class="base-slider__label">
			{{ label }}
		</label>
		<USlider
				v-model="model"
				size="xs"
				:min="minValue"
				:max="maxValue"
				:ui="{
					track: 'base-slider__track',
					thumb: 'base-slider__thumb',
					range: 'base-slider__range'
				}"
		/>
	</div>
</template>

<style lang="scss">
$b: '.base-slider';

#{$b} {
	&__track {
		background-color: #F5F5F5FF;
	}

	&__thumb {
		width: rem(15px, 16px);
		height: rem(15px, 16px);
		box-shadow: 0 1px 10px #E50914, 0 1px 5px rgba(229, 9, 20, 0.85);
		outline: #E50914;
		cursor: pointer;
	}

	&__range {
		@apply bg-accent;
	}

	&__label {
		margin-bottom: rem(15px, 16px);
	}
}
</style>
