<script setup lang="ts">
import InputText from 'primevue/inputtext';

const props = withDefaults(defineProps<{
	placeholder: string
	typeValue?: string
}>(), {typeValue: 'text'});

const model = defineModel<string>();
</script>

<template>
	<div>
		<InputText
				v-model="model"
				name="username"
				:type="typeValue"
				:placeholder="placeholder"
				class="base-input"
		/>
	</div>
</template>

<style lang="scss">
$b: '.base-input';

#{$b} {
	width: 100%;
	font-size: rem(16px) !important;
	padding: rem(10px) !important;
	border: 1px solid $bg-accent !important;
	border-radius: rem(5px) !important;
}
</style>
