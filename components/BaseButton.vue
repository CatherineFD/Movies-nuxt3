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
	border: 1px solid $bg-accent;
	transition: all 0.3s ease-out;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-shrink: 0;
	text-transform: uppercase;

	&:hover {
		box-shadow: 0 1px 3px $bg-accent, 0 1px 2px $bg-accent-18;
		transform: scale(1.05);
	}
}
</style>
