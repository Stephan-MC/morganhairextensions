import {
	IMAGE_CONFIG,
	IMAGE_LOADER,
	type ImageLoaderConfig,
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
import { ENVIRONMENT, morganInterceptor } from "shared";
import { environment } from "../environments/environment";
import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		// Only enable Cloudflare Image Transformations in production since local dev
		// (cdn.morganhairextensions.localhost) does not serve /cdn-cgi/image/.
		// Custom IMAGE_LOADER strips the CDN origin from full API URLs because Angular's
		// built-in provideCloudflareLoader expects relative paths and rejects absolute URLs.
		...(environment.production
			? [
					{
						provide: IMAGE_LOADER,
						useValue: (config: ImageLoaderConfig) => {
							const origin = `https://cdn.${environment.domain}`;
							const path = config.src.startsWith(origin)
								? config.src.slice(origin.length)
								: config.src;

							// Leave non-CDN absolute URLs untouched
							if (/^https?:\/\//.test(path)) {
								return path;
							}

							const normalized = path.startsWith("/") ? path : `/${path}`;
							const params = config.width
								? `width=${config.width},quality=80,format=auto`
								: "quality=80,format=auto";
							return `${origin}/cdn-cgi/image/${params}${normalized}`;
						},
					},
				]
			: []),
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
		provideHttpClient(withFetch(), withInterceptors([morganInterceptor])),
		{
			provide: ENVIRONMENT,
			useValue: environment,
		},
	],
};
