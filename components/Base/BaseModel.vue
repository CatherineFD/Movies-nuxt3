<template>
	<ClientOnly>
		<teleport :to="to">
				<div class="base-model">
					<div class="base-model__container">
						<div class="base-model__close">
							<IconClose/>
						</div>

						<slot/>
					</div>
				</div>
		</teleport>
	</ClientOnly>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ to?: string }>(), {to: 'body'})
</script>

<style scoped lang="scss">
$b: '.base-model';

#{$b} {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;

	&__container {
		position: absolute;
		top: rem(20px);
		left: rem(20px);
	}

	&__close {
		
	}
}
</style>
