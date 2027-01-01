import { Routes } from "@angular/router";
import { wigResolver, wigsResolver } from "shared";

export const routes: Routes = [
	{
		path: "",
		title: "Style without limits",
		pathMatch: "full",
		loadComponent: () =>
			import("./landing/landing.page").then((m) => m.LandingPage),
	},
	{
		path: "cart",
		title: "Your cart, confirm order and checkout",
		loadComponent: () => import("./cart/cart.page").then((m) => m.CartPage),
	},
	{
		path: "shop",
		title:
			"Browse, Explore and discover wigs that fit your unique style from our large collection",
		resolve: {
			wigs: wigsResolver,
		},
		loadComponent: () => import("./shop/shop.page").then((m) => m.ShopPage),
	},
	{
		path: "wig",
		children: [
			{
				path: "not-found",
				loadComponent: () =>
					import("./wig/not-found/not-found.page").then((m) => m.NotFoundPage),
			},
			{
				path: ":wig",
				pathMatch: "full",
				resolve: {
					wig: wigResolver,
				},
				loadComponent: () => import("./wig/wig.page").then((m) => m.WigPage),
			},
		],
	},
	{
		path: "checkout",
		loadComponent: () =>
			import("./checkout/checkout.page").then((m) => m.CheckoutPage),
	},

	{
		path: "contact",
		title: "Need more assistance, Get in touch with me",
		loadComponent: () =>
			import("./contact/contact.page").then((m) => m.ContactPage),
	},
	{
		path: "about",
		title: "The story behind every hair strand",
		loadComponent: () => import("./about/about.page").then((m) => m.AboutPage),
	},
	{
		path: "privacy-policy",
		title: "Privacy Policy | Morgan Hair",
		loadComponent: () =>
			import("./privacy-policy/privacy-policy.page").then(
				(m) => m.PrivacyPolicyPage,
			),
	},
	{
		path: "terms-and-conditions",
		title: "Terms and Conditions | Morgan Hair",
		loadComponent: () =>
			import("./terms-and-conditions/terms-and-conditions.page").then(
				(m) => m.TermsAndConditionsPage,
			),
	},
	{
		path: "refund-policy",
		title: "Refund Policy | Morgan Hair",
		loadComponent: () =>
			import("./refund-policy/refund-policy.page").then(
				(m) => m.RefundPolicyPage,
			),
	},
	{
		path: "login",
		title: "Sign In | Morgan Hair",
		loadComponent: () => import("./login/login.page").then((m) => m.LoginPage),
	},
	{
		path: "signup",
		title: "Create Account | Morgan Hair",
		loadComponent: () =>
			import("./signup/signup.page").then((m) => m.SignupPage),
	},
];
