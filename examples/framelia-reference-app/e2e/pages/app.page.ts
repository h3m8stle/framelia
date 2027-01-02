import { expect } from "@playwright/test";

import { BasePage } from "./base.page";

export class AppPage extends BasePage {
  get dashboard() {
    return this.page.getByTestId("dashboard-page");
  }

  get settings() {
    return this.page.getByTestId("settings-page");
  }

  get recentTransactions() {
    return this.page.getByText("Recent transactions");
  }

  get revenueStat() {
    return this.page.getByText("$248,900");
  }

  get emailInput() {
    return this.page.getByLabel("Email");
  }

  get signOutButton() {
    return this.page.getByRole("button", { name: /sign out/i }).first();
  }

  get mobileMenuTrigger() {
    return this.page.getByRole("button", { name: "Toggle Sidebar" });
  }

  get mobileMenu() {
    return this.page.getByRole("dialog", { name: "Sidebar" });
  }

  /** Opens the navigation drawer and waits until its slide-in transition has finished. */
  async openMobileMenu() {
    // A click before hydration does nothing, so click again until the drawer is open.
    await expect(async () => {
      if (!(await this.mobileMenu.isVisible())) await this.mobileMenuTrigger.click();
      await expect(this.mobileMenu).toBeVisible({ timeout: 1_000 });
    }).toPass({ timeout: 15_000 });
    await this.mobileMenu.evaluate((menu) =>
      Promise.all(menu.getAnimations().map((animation) => animation.finished)),
    );
  }

  async goto() {
    await this.page.goto("/app");
  }

  async gotoSettings() {
    await this.page.goto("/app/settings");
  }

  async signOut() {
    await this.signOutButton.click();
  }
}
