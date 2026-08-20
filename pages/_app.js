import { ApolloProvider } from "@apollo/client";
import client from "../client";
import SizeContextProvider from "../components/context/sizeContext";
import Layout from "../components/Layout.js";

import "../styles/global.css";

import "../styles/product.scss";
import "../styles/detailed.scss";
import "../styles/product_details.scss";
import "../styles/product_image.scss";
import "../styles/product_order.scss";
import "../styles/product_suggestion.scss";
import "../styles/dropdown.scss";

import "../styles/shop.scss";
import "../styles/shop_hero.scss";
import "../styles/shop_items.scss";
import "../styles/shop_nav.scss";
import "../styles/item.scss";

import "../styles/nav.scss";
import "../styles/nav_mob.scss";
import "../styles/landing.scss";
import "../styles/pre_loader.scss";
import "../styles/hero.scss";
import "../styles/post_hero.scss";
import "../styles/gem_color.scss";
import "../styles/category_nav.scss";
import "../styles/collection.scss";
const App = ({ Component, pageProps }) => {
	return (
		<ApolloProvider client={client}>
			<SizeContextProvider>
				<Layout>
					<Component {...pageProps} />
					<link
						rel="preload"
						as="video"
						type="video/mp4"
						href="https://murjan-opti.s3.amazonaws.com/Murjan_compress.mp4"
					/>
				</Layout>
			</SizeContextProvider>
		</ApolloProvider>
	);
};

export default App;
