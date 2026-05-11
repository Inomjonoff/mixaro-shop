import styles from "./CartIcon.module.scss";
import { BiShoppingBag } from "react-icons/bi";
import { getTelegramCartUrl } from "@/lib/mixaro-api";

const CartIcon = () => {
	return (
		<div className={styles.cartIcon}>
			<span className={styles.cartIcon__price}>Telegram</span>
			<a href={getTelegramCartUrl()} className={styles.cartIcon__link}>
				<BiShoppingBag />
				<span className={styles.cartIcon__badge}>Bot</span>
			</a>
		</div>
	);
};
export default CartIcon;
