<script setup lang="ts">
interface ITaskProps {
	title: string,
	condition:string,
	dataEntry: string,
	dataOutput: string,
	params: any[],
	runFunction: (...args: any[]) => any;
	code?: string,
}
const props = defineProps<ITaskProps>();
const showDetail = ref<boolean>(false);
</script>

<template>
	<div class="u-block-container task-item">
		<div class="task-item__static" @click="showDetail = !showDetail">
			<p class="task-item__title task-item__title_static">{{ title }}</p>

			<IconArrow class="task-item__icon"/>
		</div>

		<Transition>
			<div v-if="showDetail" class="task-item__expend">
				<p class="task-item__title">Условие</p>
				<p class="task-item__condition">{{ condition }}</p>

				<p class="task-item__title">Данные на вход</p>
				<code class="task-item__code">
					{{ dataEntry }}
				</code>

				<p class="task-item__title">Вывод</p>
				<code class="task-item__code">
					{{ dataOutput }}
				</code>

				<p class="task-item__title">Результат</p>
				<code class="task-item__code">
					{{ runFunction(...params) }}
				</code>

				<p class="task-item__title">Решение</p>
<!--				<code class="task-item__code">-->
<!--					{{ code }}-->
<!--				</code>-->

				<task-code
						:code="code"
						:hide="true"
				/>

			</div>
		</Transition>
	</div>
</template>

<style scoped lang="scss">
$b: '.task-item';

#{$b} {
	position: relative;
	border: 1px solid $bg-accent;
	padding: rem(20px);
	box-shadow: 0 1px 10px $bg-accent,
	0 1px 5px $bg-accent-18;
	border-radius: rem(15px);

	&__icon {
		width: rem(23px);
		height: rem(11px);
		display: block;
	}

	&__static {
		display: flex;
		justify-content: space-between;
		align-items: center;
		cursor: pointer;
	}

	&__title {
		font-size: rem(24px);
		line-height: rem(28px);
		margin-bottom: rem(15px);

		&_static {
			margin-bottom: 0;
		}
	}

	&__condition {
		font-size: rem(16px);
		line-height: rem(20px);
		margin-bottom: rem(15px);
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
}
</style>
