import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Providers from "@/context/Providers";
import "@/styles/globals.scss";

export const metadata: Metadata = {
	title: "Mixaro Shop — Premium Store",
	description:
		"Mixaro Shop — Telegram bot orqali qulay xarid qiling. Shop conveniently via Telegram bot with thousands of products.",
	keywords: "mixaro, shop, telegram, bot, online store",
	icons: {
		icon: "/shop-icon.png",
	},
	openGraph: {
		title: "Mixaro Shop",
		description: "Telegram bot orqali qulay xarid qiling",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="ru">
			<head>
				{/* Telegram WebApp SDK — needed for Mini App auto-auth */}
				<Script
					src="https://telegram.org/js/telegram-web-app.js"
					strategy="beforeInteractive"
				/>
			</head>
			<body>
				<Providers>
					<Header />
					<main style={{ paddingTop: "72px" }}>{children}</main>
					<Footer />
				</Providers>
			</body>
		</html>
	);
}
