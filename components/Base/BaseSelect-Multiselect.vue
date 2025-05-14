<script setup lang="ts">
import Multiselect from "vue-multiselect";
import type { ISort } from '~/types/sort';

const props = defineProps<{
	options: ISort[]
}>();

const model = defineModel<ISort>();
</script>

<template>
	<multiselect
			id="single-select-object"
			v-model="model"
			:options="props.options"
			:internal-search="true"
			track-by="id"
			label="value"
			:searchable="true"
	>
		<template #singleLabel="{ option }">
        <span class="option__desc">
          <span class="option__title">{{
							option.label
						}}</span>
        </span>
		</template>

		<template #option="props">
			<div class="option__desc">
				<span class="option__title">{{ props.option?.label }}</span>
			</div>
		</template>
	</multiselect>
</template>

<style src="../../node_modules/vue-multiselect/dist/vue-multiselect.min.css"></style>
<style lang="scss">
:deep .multiselect {
	background-color: transparent;
}
</style>
