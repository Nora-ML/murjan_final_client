import React, { createElement, useEffect, useRef, useState } from "react";
import Router from "next/router";
//import Cart from "../Icons/Cart";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// item display requirment
// 1- appear on scroll (one by one)
// 2- container moves up slightly
// 3- inner image zooms out slightly
// 4- item details slide in after the image  (one by one)

gsap.registerPlugin(ScrollTrigger);

const Item = ({ size, product, specialClass }) => {
	console.log("[]");

	const { name, price, image, id } = product;
	const [active, setActive] = useState(false);
	const [fav, setFav] = useState("");
	const main = useRef();

	let position;

	var openFSM = function (event) {
		let expanded = document.querySelector("#expanded-card");
		let cardContainer = document.querySelector(".shop_page_container");
		let image = event.target;
		position = image.getBoundingClientRect();
		let size = {
			width: window.getComputedStyle(image).width,
			height: window.getComputedStyle(image).height,
		};

		const backGround = image.src;
		console.log("OPEN CARD", backGround);
		expanded.style.position = "fixed";
		expanded.style.backgroundImage = `url(${backGround})`;
		expanded.style.backgroundColor = "#f3eadd";
		expanded.style.backgroundPosition = "center";
		expanded.style.backgroundSize = "cover";
		expanded.style.backgroundRepeat = "no-repeat";
		expanded.style.top = position.top + "px";
		expanded.style.left = position.left + "px";
		expanded.style.height = size.height;
		expanded.style.width = size.width;
		expanded.style.margin = image.style.margin;

		setTimeout(function () {
			expanded.classList.add("growing");
			expanded.style.height = "100vh";
			expanded.style.width = "55vw";
			expanded.style.top = "0";
			expanded.style.left = "0";
			expanded.style.margin = "0";
			expanded.style.zIndex = "5";
		}, 200);

		setTimeout(function () {
			Router.push(`/shop/product/${product.id}`);
		}, 550);
		setTimeout(function () {
			expanded.classList.remove("growing");
			expanded.classList.add("full-screen");
			expanded.style.clipPath = "inset(0% 0% 0% 0%)";

			setTimeout(() => {
				expanded.style.border = "magenta 3px solid";
				expanded.style.transition = "all 1s linear";
				expanded.style.clipPath = "inset(0% 0% 0% 100%)";
				setTimeout(() => {
					expanded.style.border = "yellow 3px solid";
					expanded.remove();
				}, 100);
			}, 1500);
		}, 1500);
	};

	const addToFavs = (e) => {
		console.log("e", e);
		let icon =
			"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Heart_coraz%C3%B3n.svg/800px-Heart_coraz%C3%B3n.svg.png";
		let icon_description = "red heart";
		let className = "favourites-icon";
		let className_temp = "temporary";

		const clickPosition_top = e.y;
		const clickPosition_left = e.x;
		const siblingExists =
			e.nextSibling && e.nextSibling.alt === icon_description;

		console.log("left", clickPosition_left, "top", clickPosition_top);

		if (siblingExists) {
			console.log("SiblingExists", siblingExists);
			e.nextSibling.remove();
		} else {
			return createHeart(
				icon,
				icon_description,
				className,
				className_temp,
				clickPosition_top,
				clickPosition_left
			);
		}
	};

	const createHeart = (img, iconDesc, class1, class2, top, left) => {
		console.log("Heart created ");

		/* setTimeout(() => {
			console.log("rest fav");
			return (
				<img
					src={img}
					alt={iconDesc}
					style={{ top: "5px", left: "5px" }}
					className={class1}
				/>
			);
		}, 1000); */
		return (
			<img
				src={img}
				alt={iconDesc}
				style={{ top: `${top}px`, right: `${left}px` }}
				className={class1 + " " + class2}
			/>
		);
	};

	return (
		<div className={`shop_item ${specialClass}`}>
			<div className={`image_wrapper `}>
				<img
					onDoubleClick={(e) => setFav(e)}
					onClick={(event) => openFSM(event)}
					//onClick={() => transitionAnim()}
					className={`shop_item-img id_${id}_img`}
					src={image[0]}
					//src={image3}
					//src={arrayImages[Math.floor(Math.random() * 6)]}
					alt=""
				/>

				{fav && addToFavs(fav)}
			</div>
			<div className={`shop_item-details ${size}`}>
				<p className="shop_item_details-name">{name}</p>
				<p className="shop_item_details-price">{price}</p>
			</div>
			{/* <Cart product={id} /> */}
		</div>
	);
};
export default Item;
