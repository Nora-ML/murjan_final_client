import React, { useContext } from "react";
/* import { FilterContext } from "../../components/context/filterContext"; */
import client from "../../client";
import ShopHero from "../../components/shop/shop_hero";
import ShopNav from "../../components/shop/shop_nav.js";
import ShopItems from "../../components/shop/shop_items";

// Queries and mutation
/* import { useQuery } from "@apollo/client"; */
import {
	CATEGORY_PARAM,
	COLLECTION_PARAM,
	COLLECTIONS_BASIC,
	CATEGORIES_BASIC,
	PRODUCT_COUNT,
} from "../../requests/query";

export const getStaticPaths = async () => {
	const {
		data: { productCount },
	} = await client.query({ query: PRODUCT_COUNT });
	const {
		data: { categories },
	} = await client.query({ query: CATEGORY_PARAM });
	const {
		data: { collections },
	} = await client.query({ query: COLLECTION_PARAM });

	let itemsPerpage = 15;
	let pagesCount = [...new Array(Math.ceil(productCount / itemsPerpage))].fill(
		1
	);

	let generalArray = pagesCount.map((page, index) => {
		if (index === 0) {
			return {
				params: {
					page: [""],
				},
			};
		}
		return {
			params: {
				page: ["page_" + JSON.stringify(index + 1)],
			},
		};
	});
	let categoryArray = categories.map((category, index) => {
		let { name, products } = category;
		let formattedName = name.split(" & ").join("+");
		return {
			params: {
				page: [formattedName],
			},
		};
	});
	let collectionArray = collections.map((collection, index) => {
		let { name, products } = collection;
		let formattedName = name.split(" ").join("_");

		return {
			params: {
				page: [formattedName],
			},
		};
	});

	return {
		paths: [...generalArray, ...categoryArray, ...collectionArray],
		fallback: false,
	};
};
export const getStaticProps = async () => {
	const {
		data: { categories },
	} = await client.query({ query: CATEGORIES_BASIC });
	const {
		data: { collections },
	} = await client.query({
		query: COLLECTIONS_BASIC,
	});
	return {
		props: {
			collections,
			categories,
		},
	};
};

const ShopPage = ({ collections, categories, params }) => {
	console.log("[SHOP PAGE] : categories", categories);
	console.log("[SHOP PAGE] : collections", collections);
	console.log("[SHOP PAGE] : params", params);

	return (
		<div className="shop_page_container">
			<ShopHero categories={categories} collections={collections} />
			<div className="shop_page-items-filter_container">
				<ShopNav categories={categories} collections={collections} />
				<ShopItems />
			</div>
			{/*<Pagination itemsPerPage={itemsPerpage} currentPage={query.page} /> */}
		</div>
	);
};

/* export async function getServerSideProps(context) {
	const cookie = getCookie("filter", context.req);
	console.log("cookie", decodeURIComponent(cookie));

	return { props: { cookie: cookie, query: context.query } };
}
 */
export default ShopPage;
