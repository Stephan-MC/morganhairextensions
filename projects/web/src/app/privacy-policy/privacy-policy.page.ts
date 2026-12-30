import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-privacy-policy",
	imports: [RouterLink],
	templateUrl: "./privacy-policy.page.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./privacy-policy.page.scss",
})
export class PrivacyPolicyPage {
	readonly lastUpdated = "December 26, 2026";
}
