"use client";

import { getTelegramBotUrl, getTelegramProductUrl } from "@/lib/mixaro-api";
import ProductType from "@/types/ProductType";
import styles from "./AddToCart.module.scss";

type AddToCartProps = {
	product: ProductType;
};

const AddToCart = ({ product }: AddToCartProps) => {
	const { id, stock, size } = product;

	return (
		<section>
			<div className={styles.size}>
				<span className={styles.size__title}>Size</span>
				<div className={styles.size__container}>
					{size?.map((s, index) => (
						<span key={index} className={styles.size__btn}>
							{s}
						</span>
					))}
				</div>
			</div>
			<div className={styles.btnContainer}>
				<a href={getTelegramProductUrl(id)} className={styles.btnContainer__btn}>
					Order in Telegram
				</a>
				<a href={getTelegramBotUrl()} className={styles.btnContainer__btn}>
					Ask Support
				</a>
			</div>
			<p>Available in bot stock: {stock}</p>
		</section>
	);
};
export default AddToCart;
