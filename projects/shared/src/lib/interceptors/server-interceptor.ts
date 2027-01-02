import { isPlatformServer } from "@angular/common";
import type { HttpInterceptorFn } from "@angular/common/http";
import { inject, PLATFORM_ID, REQUEST } from "@angular/core";
import { ENVIRONMENT } from "../types";

/** Headers copied from the incoming browser request to API calls made during SSR. */
const FORWARDED_HEADERS = [
	"cookie",
	"authorization",
	"x-requested-with",
	"referer",
	"accept",
	"accept-encoding",
	"accept-language",
	"user-agent",
];

/**
 * SERVER ONLY. Makes API calls rendered on the server behave as if the user's
 * browser had sent them. It never runs any logic in the browser.
 *
 * It owns everything server-specific:
 *  - forwarding the user's cookies/credentials to our own API (and only ours)
 *  - exposing the XSRF cookie value as the X-XSRF-TOKEN header
 *  - defaulting Accept to JSON
 *
 */
export const serverInterceptor: HttpInterceptorFn = (req, next) => {
	if (!isPlatformServer(inject(PLATFORM_ID))) {
		return next(req);
	}

	const environment = inject(ENVIRONMENT);

	// Never leak the user's credentials to third-party URLs
	if (!new RegExp(`^https?://api.${environment.domain}`).test(req.url)) {
		return next(req);
	}

	const serverReq = inject(REQUEST, { optional: true });
	if (!serverReq?.headers) {
		return next(req);
	}

	// console.log([...serverReq.headers?.entries()]);

	const headers: Record<string, string> = {};

	// TEMP: forward all incoming headers except hop-by-hop/request-specific ones
	// that break outbound SSR requests (e.g. `host`, `content-length`).
	const SKIPPED_HEADERS = new Set([
		"host",
		"content-length",
		"content-type",
		"connection",
		"keep-alive",
		"proxy-authenticate",
		"proxy-authorization",
		"te",
		"trailer",
		"transfer-encoding",
		"upgrade",
		"accept-encoding",
	]);
	for (const [name, value] of serverReq.headers.entries()) {
		if (value && !SKIPPED_HEADERS.has(name.toLowerCase())) {
			headers[name] = value;
		}
	}

	// The XSRF cookie value (URL-encoded) becomes the header the API expects
	if (!req.headers.has("X-XSRF-TOKEN")) {
		const match = headers["cookie"]?.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/);
		if (match) {
			try {
				headers["X-XSRF-TOKEN"] = decodeURIComponent(match[1]);
			} catch {
				headers["X-XSRF-TOKEN"] = match[1];
			}
		}
	}

	if (!req.headers.has("Accept")) {
		headers["Accept"] = "application/json";
	}

	return next(req.clone({ setHeaders: headers }));
};
