import { expect, test } from "../fixtures/pages.fixture";

test.describe("auth entry points", { tag: "@smoke" }, () => {
  test("root redirects to login", async ({ loginPage }) => {
    await loginPage.page.goto("/");
    await expect(loginPage.page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });

  test("login and signup are available without authentication", async ({
    loginPage,
    signupPage,
  }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();

    await signupPage.goto();
    await expect(signupPage.submitButton).toBeVisible();
  });

  test("app route redirects unauthenticated visitors to login", async ({ appPage, loginPage }) => {
    await appPage.goto();
    await expect(loginPage.page).toHaveURL(/\/login$/);
  });
});

test.describe("auth forms before hydration", () => {
  // Without scripts the page stays in the state a visitor sees before React takes over.
  test.use({ javaScriptEnabled: false });

  test("login and signup cannot submit natively", async ({ loginPage, signupPage }) => {
    await loginPage.goto();
    await expect(loginPage.submitButton).toBeDisabled();
    await loginPage.passwordInput.fill("typed-password");
    await loginPage.passwordInput.press("Enter");
    await expect(loginPage.page).toHaveURL(/\/login$/);

    await signupPage.goto();
    await expect(signupPage.submitButton).toBeDisabled();
    await signupPage.passwordInput.fill("typed-password");
    await signupPage.passwordInput.press("Enter");
    await expect(signupPage.page).toHaveURL(/\/signup$/);
  });
});
