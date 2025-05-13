<script setup lang="ts">
const props = defineProps<{
	totalPage: number
}>();

const model = defineModel<number>();
</script>

<template>
	<UPagination v-model:page="model" :total="totalPage" />
</template>

<style scoped lang="scss">

</style>
