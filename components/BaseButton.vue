<script setup lang="ts">

withDefaults(defineProps<
		{tag?: string}>(),
		{tag: 'button'}
);
</script>

<template>
	<component
		:is="tag"
		class="base-button"
	>
		<slot/>
	</component>
</template>

<style scoped lang="scss">
$b: '.base-button';

#{$b} {
	padding: rem(20px);
	border-radius: rem(12px);
	font-size: rem(16px);
	font-weight: 500;
	border: 1px solid $gold-true;
	transition: all 0.3s ease-out;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-shrink: 0;

	&:hover {
		box-shadow: 0 1px 3px rgba(209, 169, 84, 0.55), 0 1px 2px rgba(209, 169, 84, 0.18);
		transform: scale(1.05);
	}
}
</style>
