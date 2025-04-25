<script setup lang="ts">
import {formatterJoinString} from "~/utils/formatter";

const props = defineProps<{
	title: string,
	value?: string[] | undefined
}>();
</script>

<template>
<div>
	<div>{{ title }}</div>

	<div>{{ formatterJoinString(value) }}</div>
</div>
</template>

<style scoped lang="scss">

</style>
