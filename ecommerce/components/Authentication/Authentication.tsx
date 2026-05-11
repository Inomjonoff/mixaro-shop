"use client";

import { getTelegramBotUrl } from "@/lib/mixaro-api";
import styles from "./Authentication.module.scss";

const Authentication = () => {
	return (
		<section className={styles.auth}>
			<div className={styles.auth__form}>
				<h2 className={styles.auth__title}>Continue in Telegram</h2>
				<p className={styles.auth__info}>
					Mixaro Shop uses Telegram as the main account, wallet and order channel.
				</p>
				<a href={getTelegramBotUrl()} className={styles.auth__submitBtn}>
					Open Telegram Bot
				</a>
			</div>
		</section>
	);
};

export default Authentication;
