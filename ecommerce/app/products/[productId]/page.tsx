import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import ProductDetails from "@/components/ProductDetails/ProductDetails";
import PageWrapper from "@/components/PageWrapper/PageWrapper";
import { fetchMixaroProduct } from "@/lib/mixaro-api";

type Params = {
	params: {
		productId: string;
	};
};

export const generateMetadata = async ({ params: { productId } }: Params) => {
	const product = await fetchMixaroProduct(productId);

	if (!product?.name) {
		return {
			title: "Product not found",
		};
	}

	return {
		title: `Mixaro Shop - ${product.name}`,
		description: product.description,
	};
};

const SingleProductPage = async ({ params: { productId } }: Params) => {
	const product = await fetchMixaroProduct(productId);

	if (!product?.name)
		throw new Error(
			"Something went wrong, please make sure url is correct or there is problem with api, please try again."
		);

	return (
		<PageWrapper>
			<Breadcrumbs title={product?.name} product />
			<ProductDetails product={product} />
		</PageWrapper>
	);
};

export default SingleProductPage;
