"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useI18n } from "@/context/I18nContext";
import styles from "./TelegramLoginButton.module.scss";

const BOT_NAME = process.env.NEXT_PUBLIC_MIXARO_BOT_USERNAME || "mixaroshopbot";
const API_BASE = process.env.NEXT_PUBLIC_MIXARO_API_URL || "http://localhost:9090";

declare global {
	interface Window {
		onTelegramAuth?: (user: any) => void;
	}
}

export default function TelegramLoginButton() {
	const { user, login, logout, isLoading } = useAuth();
	const { t } = useI18n();
	const widgetRef = useRef<HTMLDivElement>(null);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		if (user || !widgetRef.current) return;

		// Inject the Telegram Widget script
		window.onTelegramAuth = async (tgUser: any) => {
			try {
				const res = await fetch(`${API_BASE}/api/auth/telegram-widget`, {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(tgUser),
				});
				const data = await res.json();
				if (data.token && data.user) {
					login(data.user, data.token);
				}
			} catch {}
		};

		const script = document.createElement("script");
		script.src = "https://telegram.org/js/telegram-widget.js?22";
		script.setAttribute("data-telegram-login", BOT_NAME);
		script.setAttribute("data-size", "large");
		script.setAttribute("data-onauth", "onTelegramAuth(user)");
		script.setAttribute("data-request-access", "write");
		script.async = true;
		widgetRef.current.innerHTML = "";
		widgetRef.current.appendChild(script);

		return () => {
			delete window.onTelegramAuth;
		};
	}, [user]);

	if (isLoading) return <div className={styles.skeleton} />;

	if (user) {
		return (
			<div className={styles.userMenu}>
				<button
					className={styles.userBtn}
					onClick={() => setMenuOpen((v) => !v)}
					id="user-menu-btn"
				>
					<div className={styles.avatar}>
						{user.first_name?.[0] ?? "U"}
					</div>
					<span>{user.first_name}</span>
					<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
						<path d="M6 8L1 3h10L6 8z" />
					</svg>
				</button>

				{menuOpen && (
					<div className={styles.dropdown}>
						<div className={styles.dropdownHeader}>
							<p className={styles.dropdownName}>{user.first_name} {user.last_name}</p>
							{user.username && <p className={styles.dropdownUsername}>@{user.username}</p>}
							<p className={styles.dropdownId}>ID: {user.id}</p>
						</div>
						<hr className={styles.divider} />
						<button className={styles.dropdownBtn} onClick={logout}>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
								<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
								<polyline points="16,17 21,12 16,7" />
								<line x1="21" y1="12" x2="9" y2="12" />
							</svg>
							{t("auth.logout")}
						</button>
					</div>
				)}
			</div>
		);
	}

	return (
		<div className={styles.loginWrapper}>
			<div ref={widgetRef} className={styles.telegramWidget} />
		</div>
	);
}
