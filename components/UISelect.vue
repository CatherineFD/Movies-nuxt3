<script setup lang="ts">
import type {ISort} from "~/types/sort";

const props = defineProps<{
	options: ISort[]
}>();
const model = defineModel<ISort>();
const value = ref(props.options[0].value);


watch(value, () => {
	model.value = props.options.find((item: ISort) => item.value === value.value);
});

</script>

<template>
	<div class="ui-select">
		<USelect
				v-model="value"
				:items="options"
				:content="{
					align: 'start',
					side: 'right',
					sideOffset: 2
				}"
				variant="outline"
				:ui="{
					base: 'ui-select__btn',
					leading: 'my-class'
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
		background-color: $white-true;
		color: $bg-main;
		padding: rem(10px) rem(20px);
		border-radius: rem(7px);
		text-align: left;

		.iconify {
			background-color: $bg-accent;
		}
	}
}
.group {
	font-size: rem(16px);
	justify-content: space-between;
	border-radius: rem(7px);
	padding-left: rem(15px);

	.iconify {
		background-color: $bg-accent;
		width: rem(20px);
		height: rem(20px);
		margin-right: rem(5px);
	}
}

.truncate {
	font-size: rem(16px);
}

[data-dismissable-layer] {
	border-radius: rem(7px);
}
</style>
