import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Extend the base test to include loginPage fixture
export const test = base.extend<{
  loginPage: LoginPage;
}>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
});
