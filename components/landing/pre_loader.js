import React, { useEffect, useRef, useState, useContext } from "react";
//animation
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PreLoader = ({ triggerHero }) => {
	console.log("[PRE-LOADER] ");

	const [state, setState] = useState(false);

	const text = "Murjan";
	const array = [];

	const rootz = useRef();
	for (let i = 0; i < text.length; i++) {
		if (text[i] === " ") {
			array.push("&nbsp;");
		} else {
			array.push([text[i]]);
		}
	}

	useEffect(() => {
		console.log("PRE-LOADER :: Useffect .. LOGO ANIMATION");
		let ctx = gsap.context(() => {
			// Logo animation
			array.forEach((item, i) => {
				gsap.to(`.char${i}`, {
					translateY: "0px",
					ease: "power3.inOut",
					delay: i * 0.2,
				});
			});
			//reveal text animation
			gsap.fromTo(
				".text",
				{ clipPath: "inset(0% 0% 100% 0%)" },
				{ clipPath: "inset(0% 0% 0% 0%)", duration: 1.5 }
			);
		}, rootz);

		return () => ctx.revert();
	}, []);

	useEffect(() => {
		console.log("PRE-LOADER ::checking if data is in context");
		let timer = null;
		if (!state) {
			setState(true);

			if (timer !== null) {
				clearTimeout(timer);
			}
			timer = setTimeout(() => {
				console.log(
					"PRE-LOADER ::  800ms passed, setState to True to trigger slide out "
				);
				triggerHero(true);
			}, 1000);
		}
	});

	useEffect(() => {
		console.log(
			"PRE-LOADER :: Useffect 3-1 , to trigger slide out animation if state is true"
		);
		// Container Transition out animation
		let ctx = gsap.context(() => {
			if (state === true) {
				gsap.fromTo(
					rootz.current,
					{
						yPercent: 0,
					},
					{
						yPercent: -100,
						//backgroundColor: "purple",
						duration: 2,
					},
					">"
				);
			}
		}, rootz);

		return () => ctx.revert();
	}, [state]);

	return (
		<>
			<div ref={rootz} className="text-container">
				<div className="text">
					{array.map((item, i) => (
						<h1 key={`letter${i}`} className={`char${i}`}>
							{item === "&nbsp;" ? <h1>&nbsp;</h1> : item}{" "}
						</h1>
					))}
				</div>
			</div>
		</>
	);
};
export default PreLoader;
