import {
	ApplicationConfig,
	provideBrowserGlobalErrorListeners,
	provideZonelessChangeDetection,
} from "@angular/core";
import {
	provideRouter,
	withComponentInputBinding,
	withInMemoryScrolling,
} from "@angular/router";
import { environment } from "../environments/environment";

import {
	provideHttpClient,
	withFetch,
	withInterceptors,
} from "@angular/common/http";
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration
} from "@angular/platform-browser";
import { routes } from "./app.routes";
import { ENVIRONMENT, morganInterceptor } from "shared";

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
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
