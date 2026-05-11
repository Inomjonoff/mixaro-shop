import PageWrapper from "@/components/PageWrapper/PageWrapper";
import Hero from "@/components/Hero/Hero";
import Collections from "@/components/Collections/Collections";
import PopularProducts from "@/components/PopularProducts/PopularProducts";
import Contact from "@/components/Contact/Contact";
import { fetchMixaroProducts } from "@/lib/mixaro-api";

const Home = async () => {
	const products = await fetchMixaroProducts();
	const onlyFeatured = products.filter((product) => product.featured);
	const featuredProducts = (onlyFeatured.length ? onlyFeatured : products).slice(0, 6);

	return (
		<PageWrapper>
			<Hero />
			<Collections />
			<PopularProducts products={featuredProducts} />
			<Contact />
		</PageWrapper>
	);
};

export default Home;
