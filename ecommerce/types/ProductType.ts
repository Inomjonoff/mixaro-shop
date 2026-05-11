type ProductType = {
	brand: string;
	category: string;
	description: string;
	discount: boolean;
	featured?: boolean;
	id: string;
	images: {
		id: string;
		url: string;
	}[];
	name: string;
	price: number;
	reviews: number;
	size: string[];
	stars: number;
	stock: number;
};

export default ProductType;
