import Products from "@/components/Products/Products";
import PageWrapper from "@/components/PageWrapper/PageWrapper";
import { fetchMixaroProducts } from "@/lib/mixaro-api";

export const metadata = {
	title: "Mixaro Shop - Products",
};

const ProductsPage = async () => {
	const products = await fetchMixaroProducts();

	return (
		<PageWrapper>
			<Products products={products} />
		</PageWrapper>
	);
};
export default ProductsPage;
