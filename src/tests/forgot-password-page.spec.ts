// src/tests/forgot.spec.ts
import { test, expect } from '../fixtures/forgot-password-page.fixture';

test.describe('Forgot Password Page E2E', () => {
  test.beforeEach(async ({ forgotPage }) => {
    await forgotPage.goto();
  });

  test('Button should be disabled initially', async ({ forgotPage }) => {
    expect(await forgotPage.isButtonDisabled()).toBe(true);
  });

  test('Should show required error when email is empty', async ({ forgotPage }) => {
    await forgotPage.emailInput.focus();
    await forgotPage.emailInput.blur();
    const error = await forgotPage.getErrorMessage();
    expect(error?.toLowerCase()).toContain('email is required');
  });

  test('Should show validation error for invalid email format', async ({ forgotPage }) => {
    await forgotPage.fillEmail('invalid-email');
    await forgotPage.emailInput.blur();
    const error = await forgotPage.getErrorMessage();
    expect(error?.toLowerCase()).toContain('enter valid email');
  });

  test('Should enable send link button for valid email', async ({ forgotPage }) => {
    await forgotPage.fillEmail('test@stackenable.com');
    expect(await forgotPage.isButtonDisabled()).toBe(false);
  });

  test('Should show error toast for invalid email submission', async ({ forgotPage, page }) => {

    await forgotPage.fillEmail('test@stackenable.com');
    await forgotPage.clickSendResetLink();
    const toast = forgotPage.page.locator('div[role="alert"].toast-message');

    await expect(toast).toBeVisible({ timeout: 5000 });
    await expect(toast).toHaveText("User not found with given email : test@stackenable.com");
    await expect(toast).toHaveAttribute("aria-label", 
        "User not found with given email : test@stackenable.com"
    );
  });

  // Show success toast for valid email submission
  test('Should show success toast for valid email submission', async ({ forgotPage }) => {
        await forgotPage.fillEmail('corona.safeway@stackenable.com');
        await forgotPage.clickSendResetLink();
        const toast = forgotPage.page.locator('div[role="alert"].toast-message');
        await expect(toast).toBeVisible({ timeout: 5000 });
        await expect(toast).toHaveText(" Please check mail to set your new password ");
        await expect(toast).toHaveAttribute("aria-label",
            "Please check mail to set your new password"
        );
    });
});
