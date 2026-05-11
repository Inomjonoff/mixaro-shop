"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type Language = "uz" | "ru" | "en";

const TRANSLATIONS: Record<Language, Record<string, string>> = {
	uz: {
		"nav.home": "Bosh sahifa",
		"nav.products": "Mahsulotlar",
		"nav.about": "Biz haqimizda",
		"hero.badge": "Yangi kolleksiya 2025",
		"hero.title": "Mixaro Shop",
		"hero.subtitle": "Botdan qulay tarzda xarid qiling. Minglab mahsulotlar sizni kutmoqda.",
		"hero.cta": "Do'konga kirish",
		"hero.openBot": "Botni ochish",
		"auth.login": "Telegram orqali kirish",
		"auth.logout": "Chiqish",
		"auth.profile": "Profil",
		"auth.welcome": "Xush kelibsiz",
		"products.title": "Barcha mahsulotlar",
		"products.inStock": "Mavjud",
		"products.outOfStock": "Tugagan",
		"products.buyInBot": "Botda sotib olish",
		"products.viewDetails": "Ko'rish",
		"footer.tagline": "Telegram orqali xarid qiling",
		"footer.rights": "Barcha huquqlar himoyalangan.",
		"lang.uz": "O'zbekcha",
		"lang.ru": "Русский",
		"lang.en": "English",
	},
	ru: {
		"nav.home": "Главная",
		"nav.products": "Товары",
		"nav.about": "О нас",
		"hero.badge": "Новая коллекция 2025",
		"hero.title": "Mixaro Shop",
		"hero.subtitle": "Удобные покупки через бота. Тысячи товаров ждут вас.",
		"hero.cta": "В магазин",
		"hero.openBot": "Открыть бота",
		"auth.login": "Войти через Telegram",
		"auth.logout": "Выйти",
		"auth.profile": "Профиль",
		"auth.welcome": "Добро пожаловать",
		"products.title": "Все товары",
		"products.inStock": "В наличии",
		"products.outOfStock": "Нет в наличии",
		"products.buyInBot": "Купить в боте",
		"products.viewDetails": "Смотреть",
		"footer.tagline": "Покупки через Telegram",
		"footer.rights": "Все права защищены.",
		"lang.uz": "O'zbekcha",
		"lang.ru": "Русский",
		"lang.en": "English",
	},
	en: {
		"nav.home": "Home",
		"nav.products": "Products",
		"nav.about": "About",
		"hero.badge": "New Collection 2025",
		"hero.title": "Mixaro Shop",
		"hero.subtitle": "Shop conveniently through the bot. Thousands of products await you.",
		"hero.cta": "Shop Now",
		"hero.openBot": "Open Bot",
		"auth.login": "Login with Telegram",
		"auth.logout": "Log Out",
		"auth.profile": "Profile",
		"auth.welcome": "Welcome",
		"products.title": "All Products",
		"products.inStock": "In Stock",
		"products.outOfStock": "Out of Stock",
		"products.buyInBot": "Buy in Bot",
		"products.viewDetails": "View",
		"footer.tagline": "Shopping via Telegram",
		"footer.rights": "All rights reserved.",
		"lang.uz": "O'zbekcha",
		"lang.ru": "Русский",
		"lang.en": "English",
	},
};

interface I18nContextType {
	lang: Language;
	setLang: (lang: Language) => void;
	t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
	lang: "ru",
	setLang: () => {},
	t: (key) => key,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
	const [lang, setLangState] = useState<Language>(() => {
		if (typeof window !== "undefined") {
			const saved = localStorage.getItem("mixaro_lang") as Language;
			if (saved && ["uz", "ru", "en"].includes(saved)) return saved;
			// Auto-detect from browser
			const browserLang = navigator.language.slice(0, 2);
			if (browserLang === "uz") return "uz";
			if (browserLang === "en") return "en";
		}
		return "ru";
	});

	const setLang = useCallback((newLang: Language) => {
		setLangState(newLang);
		try {
			localStorage.setItem("mixaro_lang", newLang);
		} catch {}
	}, []);

	const t = useCallback(
		(key: string) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS["en"]?.[key] ?? key,
		[lang]
	);

	return (
		<I18nContext.Provider value={{ lang, setLang, t }}>
			{children}
		</I18nContext.Provider>
	);
}

export function useI18n() {
	return useContext(I18nContext);
}
