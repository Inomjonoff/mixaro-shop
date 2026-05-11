import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import PageWrapper from "@/components/PageWrapper/PageWrapper";
import { getTelegramCartUrl } from "@/lib/mixaro-api";

export const metadata = {
	title: "Mixaro Shop - Cart",
};

const CartPage = () => {
	return (
		<PageWrapper>
			<Breadcrumbs title="cart" />
			<section style={{ padding: "2rem 0", textAlign: "center" }}>
				<h2>Cart and checkout live in Telegram</h2>
				<p>
					Mixaro Shop keeps cart, wallet and order creation inside the Telegram
					bot so the same balance and order flow stay consistent everywhere.
				</p>
				<a href={getTelegramCartUrl()}>Open Telegram cart</a>
			</section>
		</PageWrapper>
	);
};
export default CartPage;
