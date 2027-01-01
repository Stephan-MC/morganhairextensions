import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import {
	email,
	form,
	FormField,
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
	selector: "web-login",
	imports: [
		RouterLink,
		FormField,
		MatFormFieldModule,
		MatInputModule,
		MatButtonModule,
		MatCheckboxModule,
		MatSnackBarModule,
	],
	templateUrl: "./login.page.ng.html",
	styleUrl: "./login.page.scss",
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
	#snackBar = inject(MatSnackBar);

	readonly hidePassword = signal(true);
	readonly rememberMe = signal(false);

	form = form(
		signal({
			email: "",
			password: "",
		}),
		(schema) => {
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
		},
	);

	togglePassword() {
		this.hidePassword.update((hidden) => !hidden);
	}

	onSubmit(event: Event) {
		event.preventDefault();
		submit(this.form, async () => {
			this.#snackBar.open(
				"Signed in to your Morgan Hair account.",
				"Dismiss",
				{ duration: 3200 },
			);
			return undefined;
		});
	}

	onGoogleSignIn() {
		this.#snackBar.open("Connecting to Google Sign-In…", "Dismiss", {
			duration: 3200,
		});
	}

	onForgotPassword(event: Event) {
		event.preventDefault();
		this.#snackBar.open(
			"Password reset link sent if an account exists.",
			"Dismiss",
			{ duration: 3200 },
		);
	}
}
