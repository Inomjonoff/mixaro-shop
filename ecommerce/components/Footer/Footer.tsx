"use client";

import Link from "next/link";
import { useI18n } from "@/context/I18nContext";
import { getTelegramBotUrl } from "@/lib/mixaro-api";
import styles from "./Footer.module.scss";

const Footer = () => {
	const { t } = useI18n();

	return (
		<footer className={styles.footer}>
			<div className={styles.grid}>
				{/* Brand */}
				<div className={styles.brand}>
					<Link href="/" className={styles.logo}>
						<span>🛍️</span>
						<span className={styles.logoText}>Mixaro Shop</span>
					</Link>
					<p className={styles.tagline}>{t("footer.tagline")}</p>
					<a
						href={getTelegramBotUrl()}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.tgBtn}
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.026 9.551c-.152.675-.548.84-1.11.522l-3.073-2.265-1.484 1.428c-.165.163-.303.3-.617.3l.22-3.118 5.668-5.12c.246-.22-.054-.342-.383-.122l-7.005 4.41-3.016-.94c-.655-.204-.668-.655.137-.97l11.77-4.539c.546-.198 1.024.133.919.863z" />
						</svg>
						Telegram Bot
					</a>
				</div>

				{/* Links */}
				<div className={styles.links}>
					<h4>Navigation</h4>
					<Link href="/">Home</Link>
					<Link href="/products">Products</Link>
					<Link href="/about">About</Link>
				</div>

				{/* Support */}
				<div className={styles.links}>
					<h4>Support</h4>
					<Link href="#">Help Center</Link>
					<Link href="#">Privacy Policy</Link>
					<Link href="#">Terms of Service</Link>
				</div>
			</div>

			<div className={styles.bottom}>
				<span>© {new Date().getFullYear()} Mixaro Shop. {t("footer.rights")}</span>
				<div className={styles.langs}>
					<span>🇺🇿</span><span>🇷🇺</span><span>🇬🇧</span>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
