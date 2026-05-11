"use client";

import Link from "next/link";
import { useI18n } from "@/context/I18nContext";
import { getTelegramBotUrl } from "@/lib/mixaro-api";
import styles from "./Hero.module.scss";

const Hero = () => {
	const { t } = useI18n();

	return (
		<section className={styles.hero} id="hero">
			{/* Animated background orbs */}
			<div className={styles.orb1} />
			<div className={styles.orb2} />
			<div className={styles.orb3} />

			<div className={styles.content}>
				<div className={styles.badge}>
					<span className={styles.badgeDot} />
					{t("hero.badge")}
				</div>

				<h1 className={styles.title}>
					<span className={styles.titleGradient}>{t("hero.title")}</span>
				</h1>

				<p className={styles.subtitle}>{t("hero.subtitle")}</p>

				<div className={styles.actions}>
					<Link href="/products" className={styles.btnPrimary} id="hero-shop-btn">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
							<circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
							<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
						</svg>
						{t("hero.cta")}
					</Link>
					<a href={getTelegramBotUrl()} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary} id="hero-bot-btn">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.026 9.551c-.152.675-.548.84-1.11.522l-3.073-2.265-1.484 1.428c-.165.163-.303.3-.617.3l.22-3.118 5.668-5.12c.246-.22-.054-.342-.383-.122l-7.005 4.41-3.016-.94c-.655-.204-.668-.655.137-.97l11.77-4.539c.546-.198 1.024.133.919.863z" />
						</svg>
						{t("hero.openBot")}
					</a>
				</div>

				{/* Stats */}
				<div className={styles.stats}>
					<div className={styles.stat}>
						<span className={styles.statNum}>10K+</span>
						<span className={styles.statLabel}>Foydalanuvchilar</span>
					</div>
					<div className={styles.statDivider} />
					<div className={styles.stat}>
						<span className={styles.statNum}>500+</span>
						<span className={styles.statLabel}>Mahsulotlar</span>
					</div>
					<div className={styles.statDivider} />
					<div className={styles.stat}>
						<span className={styles.statNum}>99%</span>
						<span className={styles.statLabel}>Mamnuniyat</span>
					</div>
				</div>
			</div>

			{/* Floating cards decoration */}
			<div className={styles.decoration}>
				<div className={`${styles.floatCard} ${styles.floatCard1}`}>
					<span>🎉</span>
					<div>
						<p className={styles.floatTitle}>Yangi mahsulot!</p>
						<p className={styles.floatSub}>Hoziroq ko'ring</p>
					</div>
				</div>
				<div className={`${styles.floatCard} ${styles.floatCard2}`}>
					<span>⚡</span>
					<div>
						<p className={styles.floatTitle}>Tez yetkazib berish</p>
						<p className={styles.floatSub}>1-3 kun ichida</p>
					</div>
				</div>
				<div className={styles.glowCircle} />
			</div>
		</section>
	);
};

export default Hero;
