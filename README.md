# Playwright + Cucumber Automation Framework

A reusable TypeScript automation framework covering frontend UI, accessibility, API, and a database demonstration layer.

## Technology stack

- **Frontend:** Playwright Test + TypeScript
- **Accessibility:** `@axe-core/playwright` (axe-core)
- **API:** Cucumber.js + TypeScript + Playwright APIRequestContext
- **Database demonstration:** Cucumber.js + TypeScript + PostgreSQL (`pg`)
- **Reports:** Playwright HTML/Allure/Blob/custom JSON and Cucumber JSON
- **CI:** GitHub Actions

The frontend and API suites are executed in CI. The database examples are illustrative and are deliberately not run in CI because no hosted test database is configured.

## Framework phases

| Phase | Scope | Execution |
|---|---|---|
| V1.0 | Frontend automation framework and four product examples | CI |
| V1.1 | Accessibility integration for frontend pages | CI |
| V2.0 | Cucumber.js API automation using Playwright APIRequestContext | CI |
| V3.0 | Cucumber.js database examples and reusable PostgreSQL connection layer | Manual demonstration only; not CI |

## Prerequisites

- Node.js 22.12 or later
- npm
- Git
- A reachable Restful Booker demo API for the API suite
- A PostgreSQL database only when you intentionally run the database demonstration

## Setup

```bash
git clone https://github.com/Sabarna-dotcom/Playwright_Framework.git
cd Playwright_Framework
npm ci
npx playwright install
```

Copy `.env.example` to `.env` and adjust the values as needed. Never commit `.env`, credentials, or Playwright authentication state.

## Frontend commands

```bash
# Existing Playwright suites
npm test
npm run test:ui
npm run test:business
npm run test:framework

# Accessibility examples only
npm run test:accessibility

# TypeScript validation
npm run typecheck

# Reports
npm run report
npm run report:allure
npm run report:allure:open
```

## V1.1 — Accessibility testing

Accessibility is integrated into the existing Playwright fixture system through `AccessibilityUtils` and the `accessibility` fixture.

The reusable utility:

- Runs axe against the current Playwright page.
- Uses WCAG 2.0 and WCAG 2.1 Level A/AA tags by default.
- Produces structured findings containing rule, impact, help URL and affected targets.
- Attaches an accessibility JSON report to the Playwright test result.
- Exposes an assertion helper for projects that choose to make zero violations a release gate.

The sample suite scans the Automation Exercise homepage and Products page and attaches findings to the report. Those scans are informational baselines because the demo application is third-party and is not maintained by this repository. A separate controlled accessible HTML fixture verifies that the configured WCAG scan can pass cleanly.

Automated scans cannot identify every accessibility issue. Keyboard-only, screen-reader, and manual accessibility assessment remain necessary.

## V2.0 — API automation with Cucumber.js

API tests use Cucumber.js for Gherkin scenarios and Playwright's `APIRequestContext` for HTTP requests. The API layer is kept separate from the frontend Playwright Test fixtures.

### API structure

```text
api/
  ApiClient.ts
features/
  api/
    booking.feature
    support/
      steps.ts
cucumber.api.cjs
```

The examples against [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) demonstrate:

1. Retrieving booking identifiers.
2. Creating a booking and retrieving it.
3. Authenticating with the public demo account and updating a booking.

Run the API suite:

```bash
npm run test:api
```

The TypeScript support files are compiled to the ignored `dist-cucumber/` directory before Cucumber loads them. This avoids coupling Cucumber execution to a just-in-time TypeScript loader. The API suite runs as a separate GitHub Actions job. Its Cucumber JSON report is uploaded as a workflow artifact.

API configuration uses `API_BASE_URL`, `API_TEST_USERNAME`, and `API_TEST_PASSWORD`. The default demo credentials are public Restful Booker sample credentials, not production credentials. Replace them when targeting another API environment.

## V3.0 — Database automation demonstration

The database layer demonstrates how database scenarios can use the same Cucumber.js and TypeScript approach as the API layer. PostgreSQL is used because the repository already includes the `pg` client dependency.

### Database structure

```text
config/
  database.environment.ts
database/
  PostgresClient.ts
features/
  database/
    demo-database.feature
    support/
      steps.ts
cucumber.database.cjs
```

The demonstration includes:

- Environment-based PostgreSQL connection settings.
- A reusable connection pool and parameter-ready query method.
- A sample Cucumber feature and TypeScript step definition.
- A basic connectivity query (`SELECT 1 AS result`).

There is no hosted database configured in this project. The connection settings in `.env.example` are placeholders and must be replaced with a real test database before running the example.

**Database scenarios are intentionally excluded from all normal commands and GitHub Actions workflows.** They are not CI-tested and do not require Docker. Run the demonstration explicitly, after configuring a reachable PostgreSQL database:

```bash
npm run test:db:demo
```

This command compiles the demonstration step definitions and is opt-in. It should not be used in CI until a dedicated hosted test database and credentials are available.

## CI execution

GitHub Actions performs:

1. TypeScript validation across frontend, accessibility, API and database demonstration TypeScript files.
2. npm dependency audit.
3. Playwright tests on the configured browser matrix (the full UI suite on Chromium and the deterministic framework subset on Firefox/WebKit).
4. Cucumber API scenarios against the Restful Booker demo service.
5. Playwright and Cucumber report artifact uploads.

The PostgreSQL demonstration suite is never invoked by CI. TypeScript validation checks its source, but no database connection is attempted.

## Existing framework capabilities

The V1.0 frontend foundation remains in place: POM, COM, custom fixtures, authentication state, locator strategies, browser interactions, assertions, isolation, retries, typed test data, logging, network utilities, reporting, sharding and CI.

Business UI examples remain deliberately small under `tests/ui`; the framework roadmap is focused on reusable automation capabilities rather than increasing the number of business test cases.
