import Image from "next/image";
import CartItemType from "@/types/CartItemType";
import styles from "./CartItem.module.scss";

const CartItem = ({ image, name, size, price, amount }: CartItemType) => {
	return (
		<article className={styles.product}>
			<div className={styles.product__title}>
				<Image src={`${image}.jpg`} alt={name} width={120} height={120} />
				<div className={styles.product__desc}>
					<h5>{name}</h5>
					<p>Size: {size}</p>
					<h5>${price}</h5>
				</div>
			</div>
			<h5>{amount} item(s)</h5>
			<h5>${(price * amount).toFixed(2)}</h5>
		</article>
	);
};

export default CartItem;
