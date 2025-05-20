<script setup lang="ts">
const props = defineProps<{
	totalPage: number
}>();

const model = defineModel<number>();
</script>

<template>
	<div class="base-pagination">
		<UPagination
				v-model:page="model"
				show-edges
				:sibling-count="1"
				variant="outline"
				:total="totalPage"
				:ui="{list: 'base-pagination__list', item: 'base-pagination__item'}"
		/>
	</div>
</template>

<style lang="scss">
$b: '.base-pagination';

#{$b} {
	//padding-top: rem(30px) !important;
	//padding-bottom: rem(30px) !important;

	 &__list {
		 justify-content: center;
		 align-items: center;
	 }

	&__item {
		padding: rem(5px) rem(10px);
		border-radius: rem(7px);
		border: 1px solid transparent;
	}

	button {
		font-size: rem(16px);
	}

	[data-selected="true"] {
		border-color: $bg-accent;
	}

	.iconify {
		width: rem(20px);
	}
}
</style>
