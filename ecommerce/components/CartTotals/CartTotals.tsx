import { getTelegramCartUrl } from "@/lib/mixaro-api";
import styles from "./CartTotals.module.scss";

const CartTotals = () => {
	return (
		<div className={styles.totals}>
			<div className={styles.totals__proceed}>
				<h4>Wallet, checkout and order creation happen in Telegram.</h4>
				<a href={getTelegramCartUrl()} className={styles.totals__link}>
					Open Telegram checkout
				</a>
			</div>
		</div>
	);
};

export default CartTotals;
