import Link from "next/link";
import { useEffect, useState, useContext } from "react";
import { useRouter } from "next/router";
// Helper Functions
import { isAuth, logout } from "../../requests/auth.js";

//Website Navigation

const Nav = ({ currentUser }) => {
	console.log("-- DESKTOP NAVBAR");

	const path = useRouter().pathname;
	const [activateNav, setActivateNav] = useState(false);

	const { role, name, access } = currentUser
		? Object.values(currentUser)[0]
		: {};

	useEffect(() => {
		activateNav ? setActivateNav(!activateNav) : "";
		let navBar = document.querySelector(".navContainer")
			? document.querySelector(".navContainer")
			: document.querySelector(".navbar-mobile");

		if (path.includes("..productID")) {
			navBar.style.backgroundColor = "transparent";
			navBar.style.border = "none";
			navBar.style.color = "black";
		} else {
			console.log("[PRODUCT USEEFFCT]:", path);
			navBar.style.backgroundColor = "var(--main_color)";
			navBar.style.borderBottom = "1px solid var(--counter_light)";
			navBar.style.color = "var(--counter_light)";
		}
	}, [path]);

	const homePageNavigation = () => {
		return (
			<div className="navContainer_multiple_ul">
				<ul className="navContainer_ul">
					<li>
						<Link href="/" className="navContainer-li logo">
							Murjan
						</Link>
					</li>
				</ul>
				<ul className="navContainer_ul">
					<li>
						<Link href="/shop" className="navContainer-li shop-remove">
							Shop
						</Link>
					</li>
				</ul>
			</div>
		);
	};
	const homePageNavigationAdmin = () => {
		return (
			<div className="navContainer_multiple_ul">
				<ul className="navContainer_ul">
					<li>
						<Link href="/landing/admin" className="navContainer-li logo">
							Murjan
						</Link>
					</li>
				</ul>
				<ul className="navContainer_ul">
					<li>
						<Link href="/landing_edit" className="navContainer-li ">
							Edit Landing Page
						</Link>
					</li>
				</ul>
				<ul className="navContainer_ul">
					<li>
						<Link href="/shop/1" className="navContainer-li shop-remove">
							Shop
						</Link>
					</li>
				</ul>
			</div>
		);
	};
	const shopPageNavigation = () => {
		return (
			<div className="navContainer_multiple_ul">
				<ul className="navContainer_ul">
					<li className="cart">
						<Link href="/">
							<img
								className="cart-icon"
								src="https://www.freeiconspng.com/uploads/shopping-basket-icon-18.png"
								alt="cart"
							/>
						</Link>
					</li>
					<li>
						<Link href="/" className="navContainer-li shop-nav">
							favourites
						</Link>
					</li>
				</ul>

				<ul className="navContainer_ul">
					{
						<li>
							<Link href="/landing/admin" className="navContainer-li logo">
								Murjan
							</Link>
						</li>
					}
				</ul>

				<ul className="navContainer_ul">
					{!isAuth() && (
						<>
							<li className={path.includes("signin") ? "active" : ""}>
								<Link href="/signin">SignIn</Link>
							</li>
							<li className={path.includes("signup") ? "active" : ""}>
								<Link href="/signup">SignUp</Link>
							</li>
						</>
					)}

					{isAuth() && <li onClick={logout}>LogOut</li>}
					{role === "admin" ? (
						<li className={path.includes("admin") ? "active" : ""}>
							<Link href="/admin">Admin</Link>
						</li>
					) : role === "customer" ? (
						<li className={path.includes("user") ? "active" : ""}>
							<Link href="/user">{name}</Link>
						</li>
					) : (
						""
					)}
				</ul>
			</div>
		);
	};
	return (
		<div className="navContainer">
			{path === "/"
				? homePageNavigation()
				: path === "/landing/admin"
				? homePageNavigationAdmin()
				: shopPageNavigation()}
		</div>
	);
};
export default Nav;
