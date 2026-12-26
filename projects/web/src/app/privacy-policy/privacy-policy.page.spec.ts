import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { PrivacyPolicyPage } from "./privacy-policy.page";

describe("PrivacyPolicyPage", () => {
	let component: PrivacyPolicyPage;
	let fixture: ComponentFixture<PrivacyPolicyPage>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [PrivacyPolicyPage],
			providers: [provideRouter([])],
		}).compileComponents();

		fixture = TestBed.createComponent(PrivacyPolicyPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
