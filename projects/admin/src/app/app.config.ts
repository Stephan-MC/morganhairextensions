import {
	ApplicationConfig,
	provideBrowserGlobalErrorListeners,
	provideZonelessChangeDetection,
} from "@angular/core";
import { provideRouter, withComponentInputBinding } from "@angular/router";
import { ENVIRONMENT } from "shared";

import { routes } from "./app.routes";
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration
} from "@angular/platform-browser";
import { environment } from "../environments/environment";
import { provideHttpClient, withFetch } from "@angular/common/http";

export const appConfig: ApplicationConfig = {
	providers: [
		provideBrowserGlobalErrorListeners(),
		provideZonelessChangeDetection(),
		provideRouter(routes, withComponentInputBinding()),
		provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
		provideHttpClient(withFetch()),
		{
			provide: ENVIRONMENT,
			useValue: environment,
		},
	],
};
