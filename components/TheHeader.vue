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
	<header class="u-block-container the-header">
		 <NuxtLink class="the-header__logo-link" to="/">
			 <IconLogo class="the-header__logo"/>
			 <span>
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
	width: 100%;
	padding: rem(20px) rem(40px);
	z-index: 10;
	display: flex;
	position: relative;
	box-shadow: 0 1px 10px $bg-accent,
	0 1px 5px $bg-accent-18;
	border-radius: rem(15px);
	justify-content: space-between;

	&__logo-link {
		font-size: rem(26px);
		text-transform: uppercase;
		cursor: pointer;
		padding: rem(10px);
		border-radius: rem(12px);
		transition: all 0.3s ease-out;
		display: flex;
		align-items: center;
	}

	&__logo {
		width: rem(100px);
	}
}
</style>
