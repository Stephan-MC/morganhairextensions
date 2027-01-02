import {
	IMAGE_CONFIG,
	IMAGE_LOADER,
	type ImageLoaderConfig,
	provideCloudflareLoader,
} from "@angular/common";
import {
	provideHttpClient,
	withFetch,
	withInterceptors,
} from "@angular/common/http";
import {
	type ApplicationConfig,
	provideBrowserGlobalErrorListeners,
	provideZonelessChangeDetection,
} from "@angular/core";
import {
	provideClientHydration,
	withEventReplay,
	withNoIncrementalHydration,
} from "@angular/platform-browser";
import {
	provideRouter,
	withComponentInputBinding,
	withInMemoryScrolling,
} from "@angular/router";
import { browserInterceptor, ENVIRONMENT, serverInterceptor } from "shared";
import { environment } from "../environments/environment";
import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		// Use Angular's built-in Cloudflare loader in production with relative media paths.
		// In local dev (cdn.morganhairextensions.localhost), prepend the local CDN origin
		// without /cdn-cgi/image/ since local Laravel does not run Cloudflare transformations.
		...(environment.production
			? [provideCloudflareLoader(`https://cdn.${environment.domain}`)]
			: [
					{
						provide: IMAGE_LOADER,
						useValue: (config: ImageLoaderConfig) => {
							const normalized = config.src.startsWith("/")
								? config.src
								: `/${config.src}`;
							return `https://cdn.${environment.domain}${normalized}`;
						},
					},
				]),
		{
			provide: IMAGE_CONFIG,
			useValue: {
				// Restrict NgOptimizedImage srcset breakpoints to 3 fixed widths
				// (instead of Angular's ~16 defaults) to stay well within Cloudflare's
				// free tier of 5,000 unique transformations/month:
				// - 160px: cart & checkout mini thumbnails
				// - 400px: wig cards & category tiles
				// - 1000px: wig detail & full-size gallery images
				breakpoints: [160, 400, 1000],
			},
		},
		provideRouter(
			routes,
			withComponentInputBinding(),
			withInMemoryScrolling({
				scrollPositionRestoration: "enabled",
			}),
		),
		provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
		provideHttpClient(withInterceptors([serverInterceptor, browserInterceptor])),
		{
			provide: ENVIRONMENT,
			useValue: environment,
		},
	],
};
