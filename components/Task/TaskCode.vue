<script setup lang="ts">
import { copyToClipboard } from '@/utils/copy';

const props = withDefaults(defineProps<{
	code?: string,
	hide?: boolean,
}>(), { code: '', hide: false });

const show = ref<boolean>(false);
const copy = ref<boolean>(false);
const taskCopyEl = ref(null);

const titleShowBtn = computed(() => show.value ? 'Скрыть': 'Показать больше');

const openCode = () => {
	show.value = !show.value;
};

const copyCode = () => {
	copyToClipboard(props.code);
	copy.value = true;

	setTimeout(() => {
		copy.value = false;
	}, 5000);
}

</script>

<template>
	<div
			ref="taskCopyEl"
			:class="['task-copy',
				{ 'task-copy_hide': hide },
				{ 'task-copy_open': show }
		]"
	>
		<UTooltip
				v-model:open="copy"
				text="Скопировано"
				:ui="{
					content: 'tooltip__content',
					text: 'tooltip__text',
					kbdsSize: 'tooltip__kbds'
				}"
		>
			<IconCopy
					class="task-copy__icon"
					@click="copyCode"
			/>
		</UTooltip>

		<code class="task-copy__code">
			{{ code }}
		</code>

		<div
				v-if="hide"
				class="task-copy__show"
				@click="openCode"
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

<style lang="scss">
$b: '.task-copy';

#{$b} {
	position: relative;
	border-radius: rem(4px);
	background-color: #4a4a4a;
	padding: rem(15px);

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
		padding: rem(10px);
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

.tooltip {
	&__content {
		background-color: #4a4a4a;

		margin: 0;
		height: rem(30px);
	}

	&__text {
		background: $bg-accent;
		font-size: rem(12px);
		padding: rem(10px);
	}

	&__kbds {
		height: rem(30px);
	}
}
</style>
