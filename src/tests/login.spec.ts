import { expect } from "@playwright/test";
import { test } from "../fixtures/auth.fixture";

test.describe("Login page E2E tests", () => {

  test("Sign in button should be disabled initially", async ({ loginPage }) => {
    expect(await loginPage.isSignInButtonDisabled()).toBe(true);
  });

  test("Sign in button should be disabled with invalid email format", async ({
    loginPage
  }) => {
    await loginPage.emailInput.fill("invalidemail");
    expect(await loginPage.isSignInButtonDisabled()).toBe(true);
  });
  
  test("Should show validation error for invalid email format", async ({
    loginPage,
  }) => {
    await loginPage.emailInput.fill("invalidemail");
    await loginPage.emailInput.blur(); // Trigger validation
    const error = await loginPage.getErrorMessage();
    expect(error).toContain("enter valid email"); // Match your Angular validation error text
  });

  test("Sign in button should be disabled with empty password", async ({
    loginPage,
  }) => {
    await loginPage.emailInput.fill("corona.safeway@stackenable.com");
    expect(await loginPage.isSignInButtonDisabled()).toBe(true);
  });

  test("Should show validation error for empty password", async ({ loginPage }) => {
    await loginPage.emailInput.fill("corona.safeway@stackenable.com");
    await loginPage.emailInput.blur(); // Trigger validation
    await loginPage.passwordInput.focus(); // Empty password
    await loginPage.passwordInput.blur(); // Trigger validation
    const error = await loginPage.getPasswordErrorMessage();
    expect(error).toContain("password is required"); // Match with Angular validation error text
  });



  // Sign in button should be enabled with valid email and password
  test("Sign in button should be enabled with valid email and password", async ({
    loginPage,
  }) => {
    await loginPage.emailInput.fill("corona.safeway@stackenable.com");
    await loginPage.emailInput.blur(); // Trigger validation
    await loginPage.passwordInput.fill("Test@1234");
    await loginPage.passwordInput.blur(); // Trigger validation
    // Check if the sign-in button is enabled
    expect(await loginPage.isSignInButtonDisabled()).toBe(false);
  })

  test("Should show error toast for invalid credentials", async ({
    loginPage,
  }) => {
    await loginPage.login("wrong@test.com", "wrongpassword");

    // Wait for toast to appear
    const toast = loginPage.page.locator('div[role="alert"].toast-message');
    await expect(toast).toBeVisible({ timeout: 5000 });

    // Assert toast text or aria-label attribute
    await expect(toast).toHaveText(/Invalid email or Password/i);
    // OR with aria-label:
    await expect(toast).toHaveAttribute(
      "aria-label",
      /Invalid email or Password/i
    );
  });

  test("Should login successfully with valid credentials", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login("corona.safeway@stackenable.com", "Test@1234");

    // Wait for navigation or URL change, adjust path accordingly
    await expect(page).toHaveURL(/\/home/);
  });

  test("Should navigate to forgot password page", async ({ loginPage, page }) => {
    await loginPage.forgotPasswordLink.click();
    // Adjust the expected URL based on your app's routing
    await expect(page).toHaveURL(/\/auth\/forgot-password/);
  });
});
