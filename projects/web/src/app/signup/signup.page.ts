import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import {
	email,
	form,
	FormField,
	minLength,
	required,
	submit,
} from "@angular/forms/signals";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { RouterLink } from "@angular/router";

@Component({
	selector: "web-signup",
	imports: [
		RouterLink,
		FormField,
		MatFormFieldModule,
		MatInputModule,
		MatButtonModule,
		MatCheckboxModule,
		MatSnackBarModule,
	],
	templateUrl: "./signup.page.ng.html",
	styleUrl: "./signup.page.scss",
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupPage {
	#snackBar = inject(MatSnackBar);

	readonly hidePassword = signal(true);
	readonly acceptedTerms = signal(false);

	form = form(
		signal({
			name: "",
			email: "",
			password: "",
		}),
		(schema) => {
			required(schema.name, {
				message: "Full name is required",
				when: ({ state }) => state.touched(),
			});
			minLength(schema.name, 2, {
				message: "Name is too short",
			});
			required(schema.email, {
				message: "Email address is required",
				when: ({ state }) => state.touched(),
			});
			email(schema.email, {
				message: "Please enter a valid email address",
			});
			required(schema.password, {
				message: "Password is required",
				when: ({ state }) => state.touched(),
			});
			minLength(schema.password, 8, {
				message: "Must be at least 8 characters",
			});
		},
	);

	togglePassword() {
		this.hidePassword.update((hidden) => !hidden);
	}

	onSubmit(event: Event) {
		event.preventDefault();
		if (!this.acceptedTerms()) {
			this.#snackBar.open(
				"Please accept the Terms and Conditions and Privacy Policy.",
				"Dismiss",
				{ duration: 3200 },
			);
			return;
		}
		submit(this.form, async () => {
			this.#snackBar.open(
				"Welcome to Morgan Hair Atelier! Your account is ready.",
				"Dismiss",
				{ duration: 3200 },
			);
			return undefined;
		});
	}

	onGoogleSignUp() {
		this.#snackBar.open("Connecting to Google Sign-Up…", "Dismiss", {
			duration: 3200,
		});
	}
}
