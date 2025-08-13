import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

type EnvName = 'develop' | 'test' | 'stage' | 'uat' | 'prod';

// Resolve environment name from TEST_ENV 
const TEST_ENV = (process.env.TEST_ENV as EnvName) || 'develop';

// Load .env.<env>
dotenv.config({ path: path.resolve(process.cwd(), `.env.${TEST_ENV}`) });

export default defineConfig({
  testDir: './src/tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 1,
  use: {
    baseURL: process.env.BASE_URL,
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Only start web server in develop environment
  webServer: TEST_ENV === 'develop' ?  {
      command: 'npm run start --prefix ../ls-ms-ui', 
      port: 3001,
      timeout: 180_000,
      reuseExistingServer: true, // Reuse local server in dev
    } : undefined,
});