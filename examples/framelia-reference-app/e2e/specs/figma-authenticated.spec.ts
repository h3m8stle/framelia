import { defineFigmaTests } from "@framelia/playwright";
import { test } from "@playwright/test";

import { AppPage } from "../pages/app.page";

// Authenticated, stateful screen: the `authenticated` project supplies the signed-in storage
// state and `prepare` opens the mobile navigation dialog. The contract compares only the
// dialog, because its Figma frame draws a different page behind the backdrop.
defineFigmaTests(test, {
  contracts: [
    new URL("../../.framelia/contracts/app.mobile-menu/visual-contract.json", import.meta.url),
  ],
  specUrl: new URL(import.meta.url),
  animationPolicy: "freeze",
  devtoolsSelector: true,
  prepare: async ({ page }, { target }) => {
    await page.goto(target.path);
    await new AppPage(page).openMobileMenu();
  },
});
