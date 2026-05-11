import ProductType from "@/types/ProductType";

const DEFAULT_API_BASE = "http://127.0.0.1:9090";
const apiBaseUrl =
	process.env.NEXT_PUBLIC_MIXARO_API_URL || process.env.MIXARO_API_URL || DEFAULT_API_BASE;

const botUsername =
	process.env.NEXT_PUBLIC_MIXARO_BOT_USERNAME ||
	process.env.MIXARO_BOT_USERNAME ||
	"";

async function fetchJson<T>(path: string): Promise<T | null> {
	try {
		const response = await fetch(`${apiBaseUrl}${path}`, {
			cache: "no-store",
		});

		if (!response.ok) {
			return null;
		}

		return (await response.json()) as T;
	} catch {
		return null;
	}
}

export async function fetchMixaroProducts(): Promise<ProductType[]> {
	const data = await fetchJson<{ items: ProductType[] }>("/api/catalog/products");
	return data?.items ?? [];
}

export async function fetchMixaroProduct(productId: string): Promise<ProductType | null> {
	return fetchJson<ProductType>(`/api/catalog/products/${productId}`);
}

export function getTelegramBotUrl(): string {
	return botUsername ? `https://t.me/${botUsername}` : "#";
}

export function getTelegramProductUrl(productId: string): string {
	return botUsername ? `https://t.me/${botUsername}?start=item_${productId}` : "#";
}

export function getTelegramCartUrl(): string {
	return botUsername ? `https://t.me/${botUsername}?start=cart` : "#";
}
