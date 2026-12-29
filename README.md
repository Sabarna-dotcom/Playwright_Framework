# Playwright TypeScript Automation Framework

A reusable frontend end-to-end automation framework built with Playwright Test and TypeScript. The demo application is [Automation Exercise](https://automationexercise.com/).

## Technology stack

- Playwright Test and TypeScript
- Page Object Model (POM) and Component Object Model (COM)
- Custom fixtures and dependency injection
- JSON-driven and Faker-based test data
- HTML, Allure, Blob and custom JSON reporting
- GitHub Actions CI with browser matrix and sharding

Cucumber.js and the existing database-related dependency are retained for later API/database phases. Frontend testing uses Playwright Test directly.

## Prerequisites

- Node.js 22 or later
- npm
- Git

## Setup

```bash
git clone https://github.com/Sabarna-dotcom/Playwright_Framework.git
cd Playwright_Framework
npm ci
npx playwright install
```

Copy `.env.example` to `.env` and configure values:

- `UI_BASE_URL`: frontend application URL
- `API_BASE_URL`: demo API URL for later phases
- `HEADLESS`: set to `false` for visible browser execution
- `UI_TEST_USER_EMAIL` and `UI_TEST_USER_PASSWORD`: required only for authenticated-project execution

Never commit `.env` or authentication state.

## Common commands

```bash
# Default test run: unauthenticated tests on Chromium, Firefox and WebKit
npm test

# All configured projects, including authenticated project (requires credentials)
npm run test:all

# Framework and business suites
npm run test:framework
npm run test:framework:all
npm run test:ui
npm run test:business

# Individual browsers
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Authenticated project (requires UI_TEST_USER_EMAIL and UI_TEST_USER_PASSWORD)
npm run test:auth

# Tag-based execution
npm run test:smoke
npm run test:regression
npm run test:sanity

# TypeScript validation
npm run typecheck

# Reports
npm run report
npm run report:allure
npm run report:allure:open
```

## Business UI examples

The initial business suite intentionally stays small and demonstrates four product journeys against Automation Exercise:

1. Verify that the product catalog is displayed.
2. Open the first product and verify its details.
3. Search for a product by name and verify the matching results.
4. Search for a product that does not exist and verify that no product cards are returned.

Run only these examples with `npm run test:business`. The tests use the existing `appPage` fixture and `ProductsPage` page object; no additional framework layer is introduced.

## Parallel execution and sharding

Playwright uses isolated browser contexts per test. The configuration enables parallel execution for independent tests.

```bash
npx playwright test --project=chromium --workers=1
npx playwright test --project=chromium --workers=4
npx playwright test --project=chromium --shard=1/2
npx playwright test --project=chromium --shard=2/2
```

Use serial groups only when execution order is genuinely required. Avoid sharing mutable accounts, carts or records across parallel tests.

## Retry demonstration

The deliberate retry demonstration is skipped in normal runs so the default suite does not intentionally fail.

Bash:

```bash
RUN_RETRY_DEMO=true npx playwright test tests/framework/retry-mechanism.spec.ts --project=chromium --retries=2 --workers=1
```

PowerShell:

```powershell
$env:RUN_RETRY_DEMO='true'
npx playwright test tests/framework/retry-mechanism.spec.ts --project=chromium --retries=2 --workers=1
Remove-Item Env:RUN_RETRY_DEMO
```

## Authentication project

The `chromium-authenticated` project depends on the `setup` project. The setup project logs in and writes `playwright/.auth/user.json`; the authenticated project consumes that state. The file is ignored by Git.

Configure the two UI test credentials in `.env` locally or repository Actions secrets in CI.

## Reports and artifacts

- HTML report: `playwright-report/`
- Allure results: `allure-results/`
- Blob reports for sharding: `blob-report/`
- Custom JSON summary: `test-results/custom-report.json`
- Failure screenshots, videos and traces: `test-results/`

## CI

GitHub Actions runs TypeScript validation and a browser/shard matrix on pushes, pull requests and manual runs. The authenticated project can be enabled from a manual workflow run when the repository secrets are configured.

## Project structure

```text
config/        Environment configuration
components/    Reusable page components
fixtures/      Custom Playwright fixtures
pages/         Page Object Model classes
reporters/     Custom reporters
test-data/     Static test data
tests/         Framework and UI test suites
types/         Shared TypeScript models and enums
utils/         Shared utilities and helpers
```

## Version 1.0 release notes

Version 1.0 focuses on reusable frontend framework infrastructure: configuration, POM/COM, fixtures, authentication state, locator strategies, browser interactions, assertions, test isolation, network monitoring, typed test data, reporting, sharding and CI.

The business UI examples are maintained separately under `tests/ui`, starting with a small product catalog, details and search suite.
