<script setup lang="ts">

const props = withDefaults(defineProps<{
	code?: string,
	hide?: boolean,
}>(), { code: '', hide: false });

const show = ref<boolean>(false);

const titleShowBtn = computed(() => show.value ? 'Скрыть': 'Показать больше');
</script>

<template>
	<div
			:class="['task-copy',
				{ 'task-copy_hide': hide },
				{ 'task-copy_open': show }
			]"
	>
		<IconCopy class="task-copy__icon"/>
		<code class="task-copy__code">
			{{ code }}
		</code>

		<div
				v-if="hide"
				class="task-copy__show"
				@click="show = !show"
		>
			{{ titleShowBtn }}
			<IconArrow
					:class="[
							'task-copy__show-icon',
						  { 'task-copy__show-icon_open': show }
					]"
			/>
		</div>
	</div>
</template>

<style scoped lang="scss">
$b: '.task-copy';

#{$b} {
	position: relative;
	border-radius: rem(4px);

	&_hide {
		max-height: rem(60px);
		overflow: hidden;
		transition: max-height 0.3s ease;
	}

	&_open {
		max-height: 100%;
	}

	&__icon {
		width: rem(20px);
		position: absolute;
		right: rem(10px);
		top: rem(5px);
		transition: opacity 0.3s ease-out;
		cursor: pointer;
		opacity: 0.8;

		&:hover {
			opacity: 1;
		}
	}

	&__code {
		background-color: #4a4a4a;
		padding: rem(2px) rem(4px);
		font-family: monospace;
		border-radius: rem(4px);
		font-size: rem(16px);
		line-height: rem(20px);
		display: flex;
		margin-bottom: rem(15px);
		white-space: pre-line;
	}

	&__show {
		font-size: rem(12px);
		color: $bg-accent;
		display: flex;
		align-items: center;
		position: absolute;
		bottom: rem(5px);
		right: rem(5px);
		transition: opacity 0.3s ease-out;
		cursor: pointer;
		opacity: 0.8;

		&:hover {
			opacity: 1;
		}
	}

	&__show-icon {
		width: rem(10px);
		height: rem(7px);
		margin-left: rem(10px);
		transition: all 0.3s ease-out;

		&_open {
			transform: rotate(180deg);
		}
	}
}
</style>
