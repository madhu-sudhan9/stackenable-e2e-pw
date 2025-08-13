// src/pages/forgot.page.ts
import { Page, Locator } from '@playwright/test';

export class ForgotPasswordPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly sendResetLinkButton: Locator;
  readonly errorMessage: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder('Enter Email');
    this.sendResetLinkButton = page.locator('button:has-text("Send Reset Link")');
    this.errorMessage = page.locator('small.p-error-invalid').filter({ hasText: /./ });
    this.toastMessage = page.locator('div.toast-message');
  }

  async goto() {
    await this.page.goto('/auth/forgot-password');
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async clickSendResetLink() {
    await this.sendResetLinkButton.click();
  }

  async getErrorMessage(): Promise<string | null> {
    const locator = this.errorMessage.first();
    if (await locator.isVisible()) {
      return (await locator.textContent())?.trim() || null;
    }
    return null;
  }

  async isButtonDisabled(): Promise<boolean> {
    return await this.sendResetLinkButton.isDisabled();
  }
}
