<script setup lang="ts">
//TODO сделать поиск отдельно поиск по ключевому слову в хедере search-by-keyword
</script>

<template>
	<header class="u-block-container the-header">

		 <div class="the-header__logo font-base"><NuxtLink to="/">Лого</NuxtLink></div>

	</header>
</template>

<style scoped lang="scss">
.the-header {
	width: 100%;
	padding: rem(20px) 0;
	z-index: 10;
	display: flex;
	position: relative;
	box-shadow: 0 1px 10px $bg-accent,
	0 1px 5px $bg-accent-18;
	border-radius: rem(15px);

	&__logo {
		font-size: rem(26px);
		text-transform: uppercase;
		cursor: pointer;
		padding: rem(10px);
		border-radius: rem(12px);
		transition: all 0.3s ease-out;

		&:hover {
			box-shadow: 0 1px 3px $bg-accent, 0 1px 2px $bg-accent-18;
			transform: scale(1.05);
		}
	}
}
</style>
