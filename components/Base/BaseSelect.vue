<script setup lang="ts">
import type {ISort} from "~/types/filter";

const props = defineProps<{
	options: ISort[]
}>();
const model = defineModel<string>();

</script>

<template>
	<div class="ui-select">
		<USelect
				v-model="model"
				:items="options"
				:content="{
					align: 'start',
					side: 'right',
					sideOffset: 2
				}"
				variant="outline"
				:ui="{
					base: 'ui-select__btn',
					itemLabel: 'my-class'
				}"
		/>
	</div>
</template>

<style lang="scss">
$b: '.ui-select';

#{$b} {
	margin-bottom: rem(20px) !important;

	&__btn {
		width: 100%;
		font-size: rem(16px);
		color: $text-main;
		background: $bg-main;
		padding: rem(10px) rem(20px);
		border-radius: rem(7px);
		border: 1px solid $bg-accent;
		text-align: left;

		.iconify {
			background: $bg-accent;
		}
	}
}
.group {
	font-size: rem(16px);
	justify-content: space-between;
	border-radius: rem(7px);
	padding: rem(5px) 0 rem(5px) rem(15px);

	.iconify {
		background: $bg-accent;
		width: rem(20px);
		height: rem(20px);
		margin-right: rem(5px);
	}

	span {
		padding: 0;
	}

	&:focus-visible {
		--tw-ring-color: $white-true;
		outline: none;
	}
}

.truncate {
	font-size: rem(16px);
}

[data-dismissable-layer] {
	border-radius: rem(7px);
}

[role="group"] {
	padding: rem(10px);
}
</style>
