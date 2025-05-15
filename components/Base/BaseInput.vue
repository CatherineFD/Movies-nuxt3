<script setup lang="ts">


const props = withDefaults(defineProps<{
	placeholder: string
	typeValue?: string
	label?: string
}>(), {typeValue: 'text', label: ''});

const model = defineModel<string>();
</script>

<template>
	<div class="base-input">
		<div
				v-if="$slots.icon"
				class="base-input__icon"
		>
			<slot name="icon"/>
		</div>
		<div class="base-input__content">
			<label
					v-if="label.length > 0"
					class="base-input__label"
			>{{ label }}</label>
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
	</div>
</template>

<style lang="scss">
$b: '.base-input';

#{$b} {
	position: relative;
	display: flex;
	align-items: center;

	input {
		font-size: rem(16px);
		color: $bg-main;
		padding: rem(10px) rem(20px);
		border-radius: rem(7px);
	}

	span {
		transform: translateY(-10%);
	}

	&__content {
		display: flex;
		flex-direction: column;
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

	&__label {
		font-size: rem(12px);
		margin-bottom: rem(10px) !important;
	}

	&__icon {
		width: rem(40px);
	}
}
</style>
