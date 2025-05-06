<script setup lang="ts">
const props = defineProps<{
	minValue: number, maxValue: number
}>();

const model = defineModel<number>();
</script>

<template>
	<USlider
			:min="minValue"
			:max="maxValue"
			v-model="model"
	/>
</template>

<style scoped lang="scss">

</style>
