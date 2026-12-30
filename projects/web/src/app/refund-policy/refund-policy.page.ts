import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-refund-policy",
	imports: [RouterLink],
	templateUrl: "./refund-policy.page.ng.html",
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: "./refund-policy.page.scss",
})
export class RefundPolicyPage {
	readonly lastUpdated = "December 26, 2026";
}
