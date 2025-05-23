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

		<base-input v-if="!isMainPage" v-model="search" :placeholder="'Поиск ...'">
			<template #icon>
				<IconSearch/>
			</template>
		</base-input>

	</header>
</template>

<style scoped lang="scss">
.the-header {
	padding: rem(20px) rem(40px);
<<<<<<< HEAD
	box-shadow: 0 1px 10px $bg-accent,
	0 1px 5px $bg-accent-18;
	display: flex;
	justify-content: space-between;
=======
	box-shadow: 0 1px 3px #E50914FF, 0 1px 2px #E509142D;
>>>>>>> 5cbf6ade8317ea143e2da37725718236623723bf

	&__logo-link {
		font-size: rem(26px);
		transition: all 0.3s ease-out;
	}
}
</style>
