import type { Metadata } from "next";
import { OneTapHome } from "@/components/onetap-home";
import { getActiveProducts, getAccount } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
	const account = await getAccount().catch(() => null);
	return {
		title: "OneTap — отзывы начинаются с одного касания",
		description: account?.description ?? "Технологическое NFC-решение для бизнеса в Казахстане.",
		openGraph: {
			title: "OneTap — отзывы начинаются с одного касания",
			description: "Премиальная NFC-карточка, которая упрощает путь клиента к отзыву в 2ГИС.",
			type: "website",
		},
	};
}

export default async function Home() {
	const products = await getActiveProducts(9).catch(() => ({ data: [] }));
	const product = products.data?.[0] ?? null;
	return <OneTapHome product={product} />;
}
