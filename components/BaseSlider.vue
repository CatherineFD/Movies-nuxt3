<script setup lang="ts">
import Slider from 'primevue/slider';


// const props = defineProps<{
// 	minValue: string, maxValue: string
// }>();

const model = defineModel<number>();
</script>

<template>
	<Slider v-model="model" range class="w-56" />
</template>

<style scoped lang="scss">

</style>
