"use client";

import { getTelegramCartUrl } from "@/lib/mixaro-api";
import styles from "./CartContent.module.scss";

const CartContent = () => {
	return (
		<section className={styles.cartContent}>
			<div className={styles.cartContent__empty}>
				<h2>Your cart lives in Telegram</h2>
				<a href={getTelegramCartUrl()}>Open Telegram cart</a>
			</div>
		</section>
	);
};

export default CartContent;
