export async function copyToClipboard(text: string) {
	try {
		await navigator.clipboard.writeText(text);
	} catch (err) {
		console.error('Ошибка при копировании:', err);
	}
}
