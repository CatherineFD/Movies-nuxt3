<script setup lang="ts">
import { useFilterStore} from '@/store/filter';
import debounce from "debounce";

const router = useRouter();
const route = useRoute();
const store = useFilterStore();
const keyWord = computed(() => store.filterCurrent.keyWord)

const search = ref<string>(keyWord.value);
const isMainPage = computed(() => route.path === '/');

const debouncedGetFilteredFilms = debounce(() => {
	store.filterCurrent.keyWord = search.value;
  router.push({path: '/'});
}, 1000);

watch(search, () => {
	debouncedGetFilteredFilms();
});
</script>

<template>
	<header
			class=" u-block-container the-header w-full z-10 relative rounded-sm"
	>
		 <NuxtLink
				 class="the-header__logo-link text-lg uppercase cursor-pointer rounded-sm flex items-center"
				 to="/"
		 >
			 <IconLogo class="the-header__logo w-[100px]"/>
			 <span class="text-bg-accent bg-accent-18">
				 Cinema<br>
				 FILM
			 </span>
		 </NuxtLink>

		<div class="flex items-center">
			<base-input v-if="!isMainPage" v-model="search" :placeholder="'Поиск ...'">
				<template #icon>
					<IconSearch/>
				</template>
			</base-input>

			<div class="the-header__menu">
				<IconMenu/>
			</div>
		</div>

	</header>
</template>

<style scoped lang="scss">
.the-header {
	padding: rem(20px) rem(40px);
	box-shadow: 0 1px 10px $bg-accent,
	0 1px 5px $bg-accent-18;
	display: flex;
	justify-content: space-between;
	align-items: center;
	
	&__logo-link {
		font-size: rem(26px);
		transition: all 0.3s ease-out;
	}

	&__menu {
		width: rem(35px);
		height: rem(35px);
		margin-left: rem(10px);
		transition: transform 0.3s ease-out;

		&:hover {
			transform: scale(1.05);
		}
	}
}
</style>
