"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n, type Language } from "@/context/I18nContext";
import TelegramLoginButton from "@/components/TelegramLoginButton/TelegramLoginButton";
import CartIcon from "@/components/CartIcon/CartIcon";
import styles from "./Header.module.scss";

const LANG_ICONS: Record<Language, string> = { uz: "🇺🇿", ru: "🇷🇺", en: "🇬🇧" };

const Header = () => {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [langOpen, setLangOpen] = useState(false);
	const path = usePathname();
	const { t, lang, setLang } = useI18n();

	useEffect(() => {
		const handler = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handler);
		return () => window.removeEventListener("scroll", handler);
	}, []);

	const navLinks = [
		{ id: 1, url: "/", text: t("nav.home") },
		{ id: 2, url: "/products", text: t("nav.products") },
		{ id: 3, url: "/about", text: t("nav.about") },
	];

	return (
		<header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`} id="header">
			{/* Logo */}
			<Link href="/" className={styles.logo}>
				<span className={styles.logoIcon}>🛍️</span>
				<span className={styles.logoText}>Mixaro</span>
				<span className={styles.logoBadge}>Shop</span>
			</Link>

			{/* Desktop Nav */}
			<nav className={styles.nav}>
				{navLinks.map((link) => (
					<Link
						key={link.id}
						href={link.url}
						className={`${styles.navLink} ${link.url === path ? styles.active : ""}`}
					>
						{link.text}
					</Link>
				))}
			</nav>

			{/* Right Controls */}
			<div className={styles.controls}>
				{/* Language Switcher */}
				<div className={styles.langWrapper}>
					<button
						className={styles.langBtn}
						onClick={() => setLangOpen((v) => !v)}
						id="lang-switcher"
					>
						{LANG_ICONS[lang]} <span>{lang.toUpperCase()}</span>
					</button>
					{langOpen && (
						<div className={styles.langDropdown}>
							{(["uz", "ru", "en"] as Language[]).map((l) => (
								<button
									key={l}
									className={`${styles.langOption} ${lang === l ? styles.langActive : ""}`}
									onClick={() => { setLang(l); setLangOpen(false); }}
								>
									{LANG_ICONS[l]} {t(`lang.${l}`)}
								</button>
							))}
						</div>
					)}
				</div>

				<CartIcon />
				<TelegramLoginButton />

				{/* Mobile Hamburger */}
				<button
					className={styles.hamburger}
					onClick={() => setMenuOpen((v) => !v)}
					aria-label="Menu"
					id="mobile-menu-btn"
				>
					<span className={`${styles.bar} ${menuOpen ? styles.open : ""}`} />
					<span className={`${styles.bar} ${menuOpen ? styles.open : ""}`} />
					<span className={`${styles.bar} ${menuOpen ? styles.open : ""}`} />
				</button>
			</div>

			{/* Mobile Nav */}
			{menuOpen && (
				<div className={styles.mobileNav}>
					{navLinks.map((link) => (
						<Link
							key={link.id}
							href={link.url}
							className={`${styles.mobileLink} ${link.url === path ? styles.active : ""}`}
							onClick={() => setMenuOpen(false)}
						>
							{link.text}
						</Link>
					))}
					<div className={styles.mobileLangRow}>
						{(["uz", "ru", "en"] as Language[]).map((l) => (
							<button
								key={l}
								className={`${styles.mobileLangBtn} ${lang === l ? styles.langActive : ""}`}
								onClick={() => { setLang(l); setMenuOpen(false); }}
							>
								{LANG_ICONS[l]}
							</button>
						))}
					</div>
				</div>
			)}
		</header>
	);
};

export default Header;
