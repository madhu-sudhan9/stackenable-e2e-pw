import { Locator, Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly passwordErrorMessage: Locator;
  readonly toastMessage: Locator;
  readonly forgotPasswordLink: Locator;


  constructor(page: Page) {
    this.page = page;
    // Use stable selectors or adapt if you can add attributes like data-testid
    this.emailInput = page.getByPlaceholder('Enter Email');
    this.passwordInput = page.getByPlaceholder('Enter Password');
    this.signInButton = page.locator('button:has-text("Sign in")');
    this.errorMessage = page.locator("small.p-error-invalid").filter({hasText: /./});
    this.passwordErrorMessage = page.locator("small.p-error-invalid.h-2rem").filter({hasText: /./});
    this.toastMessage = page.locator('div.toast-message');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot Password?' });
  }

  async goto() {
    await this.page.goto("/auth/signIn"); // Adjust to your login route if different
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async getErrorMessage(): Promise<string | null> {
    // Get the first visible small.p-error-invalid element with non-empty text
    const errorLocator = this.page
      .locator("small.p-error-invalid")
      .filter({ hasText: /./ })
      .first();

    if (await errorLocator.isVisible()) {
      return errorLocator.textContent();
    }
    return errorLocator.textContent() || null ;
  }

  async getPasswordErrorMessage(): Promise<string | null> {
    // Get the first visible small.p-error-invalid.h-2rem element with non-empty text
    const errorLocator = this.page
      .locator("small.p-error-invalid.h-2rem")
      .filter({ hasText: /./ })
      .first();

    if (await errorLocator.isVisible()) {
      return errorLocator.textContent();
    }
    return errorLocator.textContent() || null ;
  }

  async isSignInButtonDisabled(): Promise<boolean> {
    return await this.signInButton.isDisabled();
  }


}
