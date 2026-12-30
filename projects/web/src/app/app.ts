import {
  Component,
  DOCUMENT,
  Inject,
  inject,
  Renderer2,
  signal,
  ChangeDetectionStrategy
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { MatBadgeModule } from "@angular/material/badge";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { Meta } from "@angular/platform-browser";
import {
	NavigationCancel,
	NavigationEnd,
	NavigationError,
	NavigationStart,
	ResolveEnd,
	ResolveStart,
	Router,
	RouterLink,
	RouterLinkActive,
	RouterOutlet,
} from "@angular/router";
import { filter, map, of, switchMap, tap, timer } from "rxjs";
import { environment } from "../environments/environment";
import { Cart as CartService } from "./common/services/cart";
import { Cart } from "./common/components/cart/cart";

@Component({
	selector: "web-root",
	imports: [
		RouterOutlet,
		RouterLink,
		RouterLinkActive,
		MatIconModule,
		MatProgressBarModule,
		MatBadgeModule,
		MatSidenavModule,
		MatSnackBarModule,
		Cart,
	],
	templateUrl: "./app.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./app.scss",
})
export class App {
	private _router = inject(Router);
	private _snackBar = inject(MatSnackBar);
	protected readonly title = signal("web");
	readonly cart = inject(CartService);

	readonly searchOpen = signal(false);
	readonly currentYear = new Date().getFullYear();

	cartItems = toSignal(this.cart.count$, { initialValue: 0 });

	readonly isWigsActive = toSignal(
		this._router.events.pipe(
			filter((event) => event instanceof NavigationEnd),
			map((event) => {
				const path = event.urlAfterRedirects.split("?")[0].split("#")[0];
				return path === "/shop" || path.startsWith("/shop/") || path === "/wig" || path.startsWith("/wig/");
			}),
		),
		{ initialValue: false },
	);

	toggleSearch() {
		this.searchOpen.update((open) => !open);
	}

	onSearchSubmit(event: Event, query: string) {
		event.preventDefault();
		const trimmed = query.trim();
		this.searchOpen.set(false);
		this._router.navigate(["/shop"], {
			queryParams: trimmed ? { q: trimmed } : undefined,
		});
	}

	onNewsletterSubmit(event: Event, input: HTMLInputElement) {
		event.preventDefault();
		if (!input.value.trim()) {
			return;
		}
		this._snackBar.open(
			"Welcome to Morgan Hair Atelier — 10% off code sent!",
			"Dismiss",
			{ duration: 3500 },
		);
		input.value = "";
	}

	loading = toSignal(
		this._router.events.pipe(
			filter(
				(event) =>
					event instanceof NavigationStart ||
					event instanceof NavigationEnd ||
					event instanceof NavigationError ||
					event instanceof NavigationCancel ||
					event instanceof ResolveStart ||
					event instanceof ResolveEnd,
			),
			switchMap((event) => {
				if (event instanceof NavigationStart || event instanceof ResolveStart) {
					return of(true);
				}

				return timer(400).pipe(map(() => false));
			}),
		),
		{
			initialValue: false,
		},
	);

	constructor(
		meta: Meta,
		@Inject(Renderer2) renderer: Renderer2,
		@Inject(DOCUMENT) document: Document,
	) {
		this._router.events
			.pipe(
				filter((e) => e instanceof NavigationEnd),
				map(() => `${environment.url.base}${this._router.url.split("?")[0]}`),

				// Set canonical
				tap((url) => {
					const element = document.querySelector("link[rel='canonical']");

					if (element) {
						renderer.removeChild(document.head, element);
					}

					const link: HTMLLinkElement = renderer.createElement("link");
					renderer.setAttribute(link, "rel", "canonical");
					renderer.setAttribute(link, "href", url);
					renderer.appendChild(document.head, link);
				}),

				// Update meta tags
				tap((url) => {
					meta.updateTag({
						id: "og:url",
						property: "og:url",
						content: url,
					});
				}),
			)
			.subscribe();

		meta.addTags([
			{
				id: "keywords",
				name: "keywords",
				content:
					"morgan hair, hair, wig, wigs, accessories, accessory, shop, shopping, buy, sell, seller, sellers, styling, stylist, stylists, style, styles, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, accessory, accessories, lace, frontal",
			},
			{
				property: "og:image",
				id: "og:image",
				content: "/assets/images/morgan-hair-circular-flyer.jpeg",
			},
		]);
	}
}
