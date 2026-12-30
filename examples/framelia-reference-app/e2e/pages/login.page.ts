import { expect } from "@playwright/test";

import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  get heading() {
    return this.page.getByRole("heading", { name: /sign in to framelia/i });
  }

  get emailInput() {
    return this.page.getByTestId("login-email");
  }

  get passwordInput() {
    return this.page.getByTestId("login-password");
  }

  get fieldErrors() {
    return this.page.locator("form").getByRole("alert");
  }

  get submitButton() {
    return this.page.getByRole("button", { name: /^sign in$/i });
  }

  async goto() {
    await this.page.goto("/login");
  }

  /** Submits the empty form and waits until both inline field errors are shown. */
  async submitEmptyForm() {
    // Before hydration a click submits the form natively and reloads the page with a query
    // string. Let the scripts load first, and retry in case hydration is still pending.
    await this.page.waitForLoadState("networkidle");
    await expect(async () => {
      await this.submitButton.click();
      await expect(this.fieldErrors).toHaveText(
        ["That email address looks incomplete.", "Password must be at least 8 characters."],
        { timeout: 1_000 },
      );
    }).toPass({ timeout: 15_000 });
  }

  async login(email: string, password: string) {
    await this.fillControlledInput(this.emailInput, email);
    await this.fillControlledInput(this.passwordInput, password);
    await this.submitButton.click();
    await this.page.waitForURL(/\/app(?:$|\/)/, { timeout: 10_000 });
  }
}
