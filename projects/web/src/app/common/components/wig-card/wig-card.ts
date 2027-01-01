import { AsyncPipe, CurrencyPipe, NgOptimizedImage } from "@angular/common";
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	inject,
	input,
	signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { RouterLink } from "@angular/router";
import { Subject, switchMap } from "rxjs";
import type { Model } from "shared";
import { Cart } from "../../services/cart";

@Component({
	selector: "web-wig-card",
	imports: [AsyncPipe, CurrencyPipe, NgOptimizedImage, RouterLink],
	templateUrl: "./wig-card.ng.html",
	styleUrl: "./wig-card.scss",
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WigCard {
	wig = input.required<Model.Wig>();
	badge = input<string | null>(null);
	wishlisted = signal(false);

	rating = computed(() => {
		const r = this.wig().rating;
		if (!r || !r.count) {
			return null;
		}
		return {
			average: (r.weight / r.count).toFixed(1),
			count: r.count,
		};
	});

	specs = computed(() => {
		const w = this.wig();
		const parts: string[] = [];
		if (w.length?.value) {
			parts.push(`${w.length.value}"`);
		}
		if (w.lace?.name) {
			parts.push(w.lace.name);
		}
		if (w.hair_type?.name) {
			parts.push(w.hair_type.name);
		}
		return parts.length ? parts.join(" · ") : "100% Human Hair";
	});

	#toCart = new Subject<void>();
	cart = inject(Cart);

	constructor() {
		this.#toCart
			.pipe(
				takeUntilDestroyed(),
				switchMap(() => this.cart.add(this.wig())),
			)
			.subscribe();
	}

	addToCart() {
		this.#toCart.next();
	}

	toggleWishlist() {
		this.wishlisted.update((saved) => !saved);
	}
}
