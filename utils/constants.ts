import {type ISelectedFilter, Order, Type} from "~/types/filter";

export const DEFAULT_FILTER: ISelectedFilter = {
	country: 'all',
	genres: 'all',
	order: Order.RATING,
	type: Type.FILM,
	rating: [0, 10],
	years:[1920, 2050],
	keyWord: '',
};
