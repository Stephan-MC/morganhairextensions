import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-terms-and-conditions",
	imports: [RouterLink],
	templateUrl: "./terms-and-conditions.page.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./terms-and-conditions.page.scss",
})
export class TermsAndConditionsPage {
	readonly lastUpdated = "December 26, 2026";
}
