import { watch, type WatchSource, type WatchCallback, type WatchOptions } from 'vue';

export function useDebouncedWatch<T extends Readonly<WatchSource<unknown>> | Readonly<WatchSource<unknown>>[]>(
	source: T,
	cb: T extends Readonly<WatchSource<infer V>> ? WatchCallback<V> : WatchCallback<any>,
	delay = 500,
	options?: WatchOptions
): void {
	let timeout: ReturnType<typeof setTimeout> | null = null;

	watch(source as any, (...args) => {
		if (timeout) clearTimeout(timeout);

		timeout = setTimeout(() => {
			cb(...args);
		}, delay);
	}, options);
}
