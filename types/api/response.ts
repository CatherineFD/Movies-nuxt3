export interface IResponsePage<T> {
	total: number,
	totalPages: number,
	items: T[]
}

export interface IResponseArray<T> {
	total: number,
	items: T[]
}
