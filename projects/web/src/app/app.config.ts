import { IMAGE_CONFIG, provideCloudflareLoader } from "@angular/common";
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
		...(environment.production
			? [provideCloudflareLoader(`https://cdn.${environment.domain}`)]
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
