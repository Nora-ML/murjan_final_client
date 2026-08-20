import React, { useEffect } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProductImages = () => {
	useEffect(() => {
		console.log("useEffect product_image");

		var tl = gsap.timeline({
			repeat: 0,
			repeatDelay: -0.5,
		});
		/* tl.fromTo(
			".image_wrapper_default .shop_item-img",
			{
				opacity: 0.5,
				scale: 1.3,
			},
			{
				opacity: 1,
				scale: 1,
				duration: 1,
			}
		); */
		tl.fromTo(
			".image_wrapper",
			{
				clipPath: "inset(0% 100% 0% 0%)",
				scale: 1.3,
				duration: 2,
				delay: 3,
				yPercent: -20,
			},
			{
				clipPath: "inset(0% 0% 0% 0%)",
				duration: 2,
				scale: 1,
				ease: "power2.out",
				stagger: 2.5,
				yPercent: 0,
				delay: 0,
			}
		);
	}, []);

	return (
		<div className="product_image_container">
			<div className="image_wrapper">
				<img
					className="shop_item-img"
					src="https://murjan-opti.s3.amazonaws.com/Spiral_pendant_1.png"
					alt=""
				/>
			</div>
			<div className="image_wrapper">
				<img
					className="shop_item-img"
					src="https://murjan-opti.s3.amazonaws.com/butterfly_necklace_1.png"
					alt=""
				/>
			</div>
			<div className="image_wrapper">
				<img
					className="shop_item-img"
					src="https://murjan-opti.s3.amazonaws.com/Spiral_pendant_1.png"
					alt=""
				/>
			</div>
			<div className="image_wrapper">
				<img
					className="shop_item-img"
					src="https://murjan-opti.s3.amazonaws.com/butterfly_necklace_1.png"
					alt=""
				/>
			</div>
			<div className="image_wrapper">
				<img
					className="shop_item-img"
					src="https://murjan-opti.s3.amazonaws.com/butterfly_ring_1.png"
					alt=""
				/>
			</div>
		</div>
	);
};
export default ProductImages;
