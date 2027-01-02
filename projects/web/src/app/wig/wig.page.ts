import { CurrencyPipe } from "@angular/common";
import { Component, effect, inject, input, linkedSignal, ChangeDetectionStrategy } from "@angular/core";
import {
	takeUntilDestroyed,
	toObservable,
	toSignal,
} from "@angular/core/rxjs-interop";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatSelectModule } from "@angular/material/select";
import { MatTabsModule } from "@angular/material/tabs";
import { Meta, Title } from "@angular/platform-browser";
import { Subject, switchMap } from "rxjs";
import { type Model, Thumbnail } from "shared";
import { Cart } from "../common/services/cart";

@Component({
	selector: "web-wig",
	imports: [
		MatTabsModule,
		MatFormFieldModule,
		MatSelectModule,
		MatButtonModule,
		CurrencyPipe,
		Thumbnail,
		MatIconModule,
	],
	templateUrl: "./wig.page.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./wig.page.scss",
})
export class WigPage {
	#meta = inject(Meta);
	#title = inject(Title);
	wig = input.required<Model.Wig>();

	length = linkedSignal(() => this.wig()?.length);
	#cart = inject(Cart);
	#toCart = new Subject<void>();
	inCart = toSignal(
		toObservable(this.length).pipe(
			switchMap((length) => this.#cart.has(length.id)),
		),
		{ initialValue: false },
	);

	constructor() {
		this.#toCart
			.asObservable()
			.pipe(
				takeUntilDestroyed(),
				switchMap(() =>
					this.#cart.add({ ...this.wig(), length: this.length() }),
				),
			)
			.subscribe();

		effect(() => {
			const currentWig = this.wig();
			this.#title.setTitle(currentWig?.name || "Morgan Hair Wig");

			if (!currentWig) {
				return;
			}

			this.#meta.updateTag({
				id: "description",
				name: "description",
				content: currentWig.description,
			});
			this.#meta.updateTag({
				id: "og:description",
				property: "og:description",
				content: currentWig.description,
			});
			this.#meta.updateTag({
				id: "og:title",
				property: "og:title",
				content: currentWig.name,
			});
			if (currentWig.length?.thumbnail?.url) {
				this.#meta.updateTag({
					id: "og:image",
					property: "og:image",
					content: currentWig.length.thumbnail.url.replace(/^http:/, "https:"),
				});
			}
		});
	}

	addToCart() {
		this.#toCart.next();
	}
}
