import { defineFigmaTests } from "@framelia/playwright";
import { test } from "@playwright/test";

import { LoginPage } from "../pages/login.page";

// Contract-driven flow: `.framelia/contracts/login.*/visual-contract.json` (authored via
// `framelia contract create`) is the source of truth for
// route, Figma baseline, viewport, scale, and comparison thresholds. defineFigmaTests
// registers one Playwright test per contract file, fans it across every configured
// project, reconciles viewport/deviceScaleFactor, and compares against an already-pinned,
// offline baseline snapshot -- no Figma credentials or network reachable at test-run time.
defineFigmaTests(test, {
  contracts: [
    new URL("../../.framelia/contracts/login.desktop/visual-contract.json", import.meta.url),
    new URL("../../.framelia/contracts/login.mobile/visual-contract.json", import.meta.url),
  ],
  specUrl: new URL(import.meta.url),
  animationPolicy: "freeze",
  devtoolsSelector: true,
  prepare: async ({ page }, { target }) => {
    await page.goto(target.path);
  },
});

// Stateful error screen: submitting the empty form shows the inline field errors. `prepare`
// owns reaching that state and waits for both errors, so the capture never sees the form
// half-rendered. The contract's own Figma node is the error frame, not the idle login frame.
defineFigmaTests(test, {
  contracts: [
    new URL("../../.framelia/contracts/login.errors/visual-contract.json", import.meta.url),
  ],
  specUrl: new URL(import.meta.url),
  animationPolicy: "freeze",
  devtoolsSelector: true,
  prepare: async ({ page }, { target }) => {
    const loginPage = new LoginPage(page);
    await page.goto(target.path);
    await loginPage.submitEmptyForm();
  },
});
