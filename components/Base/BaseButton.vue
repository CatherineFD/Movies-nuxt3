<script setup lang="ts">

withDefaults(defineProps<
		{tag?: string}>(),
		{tag: 'button'}
);
</script>

<template>
	<component
		:is="tag"
		class="base-button rounded-sm font-medium flex justify-between items-center uppercase shrink-0"
	>
		<slot/>
	</component>
</template>

<style scoped lang="scss">
$b: '.base-button';

#{$b} {
	padding: rem(20px);
	font-size: rem(16px);
	border: 1px solid #E50914FF;
	transition: all 0.3s ease-out;
	border-radius: rem(12px);

	&:hover {
		box-shadow: 0 1px 3px #E50914FF, 0 1px 2px #E509142D;
		transform: scale(1.05);
	}
}
</style>
