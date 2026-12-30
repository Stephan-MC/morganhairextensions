import {
	Component,
	inject,
	ChangeDetectionStrategy,
	signal,
} from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatSelectModule } from "@angular/material/select";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatSliderModule } from "@angular/material/slider";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { debounceTime, map, mergeWith, tap } from "rxjs";
import { Color, HairType, Source, Texture, Wig } from "shared";
import { WigCard } from "../common/components/wig-card/wig-card";

@Component({
	selector: "web-shop",
	imports: [
		MatButtonModule,
		MatInputModule,
		MatFormFieldModule,
		MatSliderModule,
		MatSelectModule,
		MatPaginatorModule,
		MatSidenavModule,
		MatChipsModule,
		ReactiveFormsModule,
		RouterLink,
		WigCard,
	],
	templateUrl: "./shop.page.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./shop.page.scss",
})
export class ShopPage {
	#route = inject(ActivatedRoute);
	#fb = inject(FormBuilder);
	#router = inject(Router);
	private _hairTypeService = inject(HairType);
	private _textureService = inject(Texture);
	private _sourceService = inject(Source);
	private _colorService = inject(Color);

	wigService = inject(Wig);
	wigs = toSignal(this.wigService.wigs$, { requireSync: true });
	hairTypes = toSignal(this._hairTypeService.hairTypes$, { initialValue: [] });
	colors = toSignal(this._colorService.colors$, { initialValue: [] });
	textures = toSignal(this._textureService.textures$, { initialValue: [] });
	sources = toSignal(this._sourceService.sources$, { initialValue: [] });
	lengths = Array.from({ length: 14 }).map((_, i) => 6 + i * 2);

	readonly mobileFiltersOpen = signal(false);
	readonly draftMinPrice = signal(
		Number(this.#route.snapshot.queryParams["min_price"]) || 0,
	);
	readonly draftMaxPrice = signal(
		Number(this.#route.snapshot.queryParams["max_price"]) || 600,
	);

	form = this.#fb.group({
		q: this.#fb.control(this.#route.snapshot.queryParams["q"] ?? "", {
			nonNullable: true,
		}),
		filters: this.#fb.group({
			color: this.#fb.control(this.#route.snapshot.queryParams["color"], {}),
			source: this.#fb.control(this.#route.snapshot.queryParams["source"], {}),
			length: this.#fb.control(this.#route.snapshot.queryParams["length"], {}),
			texture: this.#fb.control(
				this.#route.snapshot.queryParams["texture"],
				{},
			),
			hair_type: this.#fb.control(
				this.#route.snapshot.queryParams["hair_type"],
				{},
			),
			min_price: this.#fb.control<number>(
				Number(this.#route.snapshot.queryParams["min_price"]) || 0,
			),
			max_price: this.#fb.control<number>(
				Number(this.#route.snapshot.queryParams["max_price"]) || 600,
			),
			page: this.#fb.control<number>(
				Number(this.#route.snapshot.queryParams["page"]) || 1,
				{ nonNullable: true },
			),
		}),
	});

	constructor() {
		this.#route.queryParams
			.pipe(
				takeUntilDestroyed(),
				tap((queryParams) => this.wigService.params.set(queryParams)),
			)
			.subscribe();

		this.form.controls.q.valueChanges
			.pipe(
				takeUntilDestroyed(),
				debounceTime(500),
				map((q) => ({ q })),
				tap(() => {
					this.draftMinPrice.set(0);
					this.draftMaxPrice.set(600);
					this.form.controls.filters.reset(
						{
							color: null,
							source: null,
							length: null,
							texture: null,
							hair_type: null,
							min_price: 0,
							max_price: 600,
							page: 1,
						},
						{ emitEvent: false },
					);
				}),
				mergeWith(
					this.form.controls.filters.valueChanges.pipe(
						map((value) => ({
							q: this.form.get("q")?.getRawValue(),
							...value,
						})),
					),
				),
				tap((queryParams) => {
					this.#router.navigate(this.#route.snapshot.url, {
						queryParams,
					});
				}),
			)
			.subscribe();
	}

	toggleFilter(
		controlName: "color" | "source" | "length" | "texture" | "hair_type",
		value: string | number,
	) {
		const control = this.form.controls.filters.controls[controlName];
		const normalized = String(value);
		const current = control.value == null ? null : String(control.value);
		this.form.controls.filters.patchValue({
			[controlName]: current === normalized ? null : value,
			page: 1,
		});
	}

	isFilterSelected(
		controlName: "color" | "source" | "length" | "texture" | "hair_type",
		value: string | number,
	): boolean {
		const current = this.form.controls.filters.controls[controlName].value;
		return current != null && String(current) === String(value);
	}

	clearFilters() {
		this.draftMinPrice.set(0);
		this.draftMaxPrice.set(600);
		this.form.controls.q.setValue("", { emitEvent: false });
		this.form.controls.filters.patchValue({
			color: null,
			source: null,
			length: null,
			texture: null,
			hair_type: null,
			min_price: 0,
			max_price: 600,
			page: 1,
		});
	}

	commitPriceRange() {
		this.form.controls.filters.patchValue({
			min_price: this.draftMinPrice(),
			max_price: this.draftMaxPrice(),
			page: 1,
		});
	}

	priceLabel(value: number): string {
		return `$${value}`;
	}
}
