import React, { useEffect } from "react";
import ProductDetails from "../../../components/product/product_details.js";
import ProductImages from "../../../components/product/product_image.js";
import Detailed from "../../../components/product/detailed.js";
import { PRODUCTS_ID, PRODUCT } from "../../../requests/query.js";
import client from "../../../client.js";

export const getStaticPaths = async () => {
	const {
		data: { products },
	} = await client.query({ query: PRODUCTS_ID });

	let productArray = products.map((product) => {
		return { params: { productID: [product.id] } };
	});

	return {
		paths: [...productArray],
		fallback: false,
	};
};

export const getStaticProps = async ({ params: { productID } }) => {
	let id = productID[0];
	const {
		data: { product },
	} = await client.query({
		query: PRODUCT,
		variables: { id },
	});

	console.log("[PRODUCT PAGE -SATTIC PROPS-2] :", product);

	return {
		props: {
			product,
			productID,
		},
	};
};

const Product = ({ product, productID }) => {
	console.log("[PRODUCT PAGE]:", product);
	window.scrollTo(0, 0);

	return (
		<div className="product_page_container">
			<div className="product_detail_page_container">
				<ProductImages />
				<ProductDetails />
			</div>
			<Detailed />
		</div>
	);
};
export default Product;
