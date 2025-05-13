<script setup lang="ts">


const props = withDefaults(defineProps<{
	placeholder: string
	typeValue?: string
}>(), {typeValue: 'text'});

const model = defineModel<string>();
</script>

<template>
	<div class="base-input">
		<UInput
				v-model="model"
				:placeholder="placeholder"
				:type="typeValue"
				variant="outline"
		>
			<template v-if="model?.length" #trailing>
				<UButton
						variant="link"
						size="sm"
						icon="i-lucide-circle-x"
						aria-label="Clear input"
						class="base-input__btn-clear"
						@click="model = ''"
				/>
			</template>
		</UInput>
	</div>
</template>

<style lang="scss">
$b: '.base-input';

#{$b} {
	input {
		font-size: rem(16px);
		color: $bg-main;
		padding: rem(10px) rem(20px);
		border-radius: rem(7px);
	}

	&__btn-clear {
		width: rem(20px);
		height: rem(20px);
		color: $bg-accent;
		display: flex;

		span {
			width: 100%;
			height: 100%;
		}
	}
}
</style>
