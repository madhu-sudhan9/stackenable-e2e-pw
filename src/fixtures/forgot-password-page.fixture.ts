// src/fixtures/forgot.fixture.ts
import { test as base } from '@playwright/test';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';

type ForgotFixtures = {
  forgotPage: ForgotPasswordPage;
};

export const test = base.extend<ForgotFixtures>({
  forgotPage: async ({ page }, use) => {
    const forgotPage = new ForgotPasswordPage(page);
    await use(forgotPage);
  },
});

export { expect } from '@playwright/test';
