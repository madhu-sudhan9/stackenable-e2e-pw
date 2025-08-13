###StackEnable E2E Testing (Playwright)
This repository contains the end-to-end (E2E) testing setup for the StackEnable Angular application using Playwright. It is designed to run against multiple environments (develop/local, test, stage, UAT, prod) using environment-specific .env files loaded via dotenv, with reusable fixtures and page objects, robust selectors for Angular Reactive Forms, and reliable toast assertions for ngx-toastr.

#Goals
Validate critical user journeys end-to-end across Chromium, Firefox, and WebKit.

Run smoke/regression tests against remote environments without deploying test code.

Reuse robust, accessible selectors that auto-wait and minimize flakiness.

Parameterize front-end baseURL and API base via dotenv for environment switching.

##Tech Stack
 - Playwright Test runner and fixtures

 - TypeScript

 - dotenv for environment management

 - Page Object Model (POM)

ngx-toastr-aware toast assertions

Project Structure
src/pages: Page Objects (e.g., LoginPage, ForgotPage)

src/fixtures: Shared fixtures (e.g., auth fixture, forgot fixture)

src/tests: Specs

.env.*: Environment variables (BASE_URL, API_URL)

playwright.config.ts: Loads .env based on TEST_ENV and configures baseURL, projects, and optional webServer for local runs.

Example:

src/pages/forgot.page.ts: exposes input[formcontrolname="email"], button locators for app-button, error small.p-error-invalid, and .toast-message.

src/fixtures/forgot.fixture.ts: injects ForgotPage fixture into tests.

Environments
Create the following files at the repo root:

.env.develop

BASE_URL=http://localhost:3001

API_URL=http://localhost:8080

.env.test

BASE_URL=https://test.stackenable.com

API_URL=https://api.test.stackenable.com

.env.stage

BASE_URL=https://stage.stackenable.com

API_URL=https://api.stage.stackenable.com

.env.uat

BASE_URL=https://uat.stackenable.com

API_URL=https://api.uat.stackenable.com

.env.prod

BASE_URL=https://app.stackenable.com

API_URL=https://api.stackenable.com

The Playwright config reads TEST_ENV to select the .env file and sets use.baseURL so tests can call page.goto('/path') using relative URLs.

Playwright Config
Key features:

Loads dotenv at the top and selects .env via TEST_ENV.

Sets use.baseURL from env file.

Starts local Angular server only for develop via webServer.

Defines browser projects for Chromium, Firefox, WebKit.

Guidance:

Prefer web-first assertions (await expect(locator).toBeVisible()) to reduce flakiness.

Parameterize environments via env files or flags, not hard-coded URLs.

Installation
npm ci

npx playwright install

If using a fresh machine/CI, ensure browsers are installed via the command above.

Running Tests
Cross-platform npm scripts (recommended) using cross-env:

npm run playwright:develop — runs against .env.develop and starts/reuses local Angular server if configured.

npm run playwright:test — runs against https://test.stackenable.com.

npm run playwright:stage — runs against stage.

npm run playwright:uat — runs against UAT.

npm run playwright:prod — runs against prod.

Alternative invocation:

Git Bash/macOS/Linux: TEST_ENV=test npx playwright test

Windows PowerShell: $env:TEST_ENV="test"; npx playwright test

Windows cmd: set TEST_ENV=test&& npx playwright test.

Other useful flags:

npx playwright test --ui — visual runner/inspector.

npx playwright test --headed — open browser windows.

npx playwright test -g "Forgot Password" — run by title.

npx playwright show-report — open HTML report.

Writing Tests
Selectors:

Prefer accessible locators (labels, placeholders) or stable attributes:

input[formcontrolname="email"] for Angular Reactive Forms.

page.getByPlaceholder('Enter Email') is a good alternative.

For ngx-toastr, assert message text on .toast-message and visibility of [role="alert"] container if needed.

Assertions:

Use web-first assertions for auto-waiting:

await expect(page.getByText('...')).toBeVisible().

Toasts (ngx-toastr):

The visible message lives in .toast-message; role="alert" typically sits on container.

Example:

await expect(page.getByRole('alert')).toBeVisible();

await expect(page.locator('.toast-message')).toHaveText(/Reset link sent/i).

Network mocking:

Use page.route to stub API responses for deterministic flows, especially in CI where backend is unavailable.

Example (Forgot Password):

Fill input[formcontrolname="email"], blur to trigger validation, assert small.p-error-invalid, click app-button, assert .toast-message.

Best Practices
Keep assertions in spec files; interactions and locators in page objects.

Avoid brittle CSS tied to implementation; prefer role/label/placeholder.

Parameterize environments via dotenv; don’t hardcode URLs in tests/config.

Use retries sparingly; fix flakiness by better waits and selectors.

Record traces/videos for failures to speed debugging.

Mock network for success/failure flows when live backends aren’t stable, and run a smaller live smoke where appropriate.

CI/CD Usage
This test repo should not be deployed with the Angular app; run it as a separate job targeting the environment URL (prod/test/stage) via TEST_ENV.

Typical pipeline:

Build Angular → deploy to candidate → run E2E (TEST_ENV=stage or prod-candidate) → promote on pass.

Optional post-deploy smoke against prod.

Troubleshooting
Selector timeouts: run with --ui and inspect locators; verify Angular renders formcontrolname attributes.

Toast not found: ensure assertions target .toast-message and not incorrectly assume role on the message node.

Local port mismatch: confirm .env.develop BASE_URL matches dev server port and webServer.port if used.

Env not applied: confirm TEST_ENV is set and dotenv loads the matching .env file path.

References
Playwright best practices and web-first assertions.

Parameterizing tests with dotenv and environment variables.

ngx-toastr structure: messageClass is toast-message by default.

Customizing Angular toastr and toast handling overview.

