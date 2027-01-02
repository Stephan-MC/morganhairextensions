import { NgOptimizedImage } from "@angular/common";
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
} from "@angular/core";
import type { Model } from "../../types";

const FALLBACK_IMAGE = "/assets/images/morgan-hair-circular-flyer.jpeg";

@Component({
	selector: "morgan-thumbnail",
	imports: [NgOptimizedImage],
	templateUrl: "./thumbnail.ng.html",
	changeDetection: ChangeDetectionStrategy.OnPush,
	styleUrl: "./thumbnail.css",
})
export class Thumbnail {
	alt = input<string>("");
	width = input<number | string | undefined>(undefined);
	height = input<number | string | undefined>(undefined);
	fill = input(true, { transform: booleanAttribute });
	priority = input(false, { transform: booleanAttribute });
	sizes = input<string | undefined>("400px");
	loading = input<"lazy" | "eager" | "auto">("lazy");
	decoding = input<"sync" | "async" | "auto">("async");
	disableOptimizedSrcset = input(false, { transform: booleanAttribute });
	placeholder = input<string | boolean | undefined>(undefined);
	loaderParams = input<Record<string, unknown> | undefined>(undefined);
	objectFit = input<"cover" | "contain">("cover");
	imgClass = input<string>("");

	src = input.required<string, Model.Media | File | null | string>({
		transform: (value) => {
			if (value instanceof File) {
				return URL.createObjectURL(value);
			}
			if (value && typeof value === "object") {
				const media = value as Partial<Model.Media>;
				return media.path || media.url || FALLBACK_IMAGE;
			}
			if (typeof value === "string" && value.length > 0) {
				return value;
			}
			return FALLBACK_IMAGE;
		},
	});

	/** Use NgOptimizedImage only for relative CDN paths (not blob/data/full URLs or local fallback). */
	useOptimizedImage = computed(() => {
		const value = this.src();
		if (!value || value === FALLBACK_IMAGE) {
			return false;
		}
		return !/^(blob:|data:|https?:\/\/)/.test(value);
	});
}
