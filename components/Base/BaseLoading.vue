<template>
	<div class="base-loading">
		<span class="loader"/>
	</div>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
$b: '.base-loading';

#{$b} {
	padding-top: rem(100px);
	display: flex;
	justify-content: center;
	width: 100%;

	.loader {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		display: inline-block;
		border-top: 4px solid $white-true;
		border-right: 4px solid transparent;
		box-sizing: border-box;
		animation: rotation 1s linear infinite;
	}

	.loader::after {
		content: '';
		box-sizing: border-box;
		position: absolute;
		left: 0;
		top: 0;
		width: 48px;
		height: 48px;
		border-radius: 50%;
		border-bottom: 4px solid $bg-accent;
		border-left: 4px solid transparent;
	}

	@keyframes rotation {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}
}
</style>
