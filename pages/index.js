import React, { useState } from "react";
import Script from "next/script.js";
import dynamic from "next/dynamic.js";
// Components
import client from "../client.js";
import Hero from "../components/landing/hero/hero.js";
import PostHero from "../components/landing/post_hero/post_hero.js";
const GemColor = dynamic(() =>
	import("../components/landing/gem_color/gem_color.js")
);
import PreLoader from "../components/landing/pre_loader.js";
import { LANDING } from "../requests/query.js";

export const getStaticProps = async () => {
	const { data: LandingData } = await client.query({
		query: LANDING,
	});

	console.log("[LANDING-- StaticProp] :", LandingData);

	return {
		props: {
			LandingData: LandingData.landing,
		},
	};
};

const Landing = ({ LandingData }) => {
	const [heroData, setHeroData] = useState(false);

	const { hero, postHero, slideDisplay } = LandingData;

	console.log("[LANDING] : ", LandingData);

	return (
		<>
			<Script src="/locoAll.js" />
			<PreLoader triggerHero={(data) => setHeroData(data)} />
			<main className="main_container">
				{heroData && (
					<div className="landing_container">
						<Hero hero={hero} />
						<PostHero about={postHero} />
						<GemColor gem={slideDisplay} />
						<div className="content-2">
							<p className="content__text">Murjan</p>
						</div>
					</div>
				)}
			</main>
		</>
	);
};

export default Landing;
