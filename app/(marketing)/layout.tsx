import { getAccount } from "@/lib/data";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
	const account = await getAccount().catch(() => null);
	const organizationJsonLd = account ? {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "OneTap",
		description: account.description ?? "Технологическое NFC-решение для бизнеса в Казахстане.",
		url: "https://wa.me/77713357071",
	} : null;
	return <div className="min-h-screen">{organizationJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />}{children}</div>;
}
