import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { loadEnvironmentConfig } from './config/environment';

dotenv.config();

const environment = loadEnvironmentConfig();

// Firefox and WebKit execute deterministic framework tests only. The full
// UI suite uses Chromium to reduce parallel traffic against the shared public
// demo application.
const crossBrowserFrameworkTests = [
  '**/advanced-assertions.spec.ts',
  '**/browser-interactions.spec.ts',
  '**/file-utils.spec.ts',
  '**/locator-strategies.spec.ts',
  '**/network-monitoring.spec.ts',
  '**/options-fixture.spec.ts',
  '**/test-isolation.spec.ts',
  '**/types-and-errors.spec.ts',
];

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',

  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',

  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // The UI target is a shared public demo site; keep CI traffic predictable.
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    ['./reporters/CustomReporter.ts', {
      outputFile: 'test-results/custom-report.json',
    }],
    ['blob', { outputDir: 'blob-report' }],
  ],

  timeout: 45_000,
  expect: {
    timeout: 15_000,
  },

  use: {
    baseURL: environment.UI_BASE_URL,
    headless: environment.HEADLESS,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
  },

  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: { cookies: [], origins: [] },
      },
    },
    {
      name: 'chromium-authenticated',
      testMatch: '**/auth-state.spec.ts',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },
    {
      name: 'chromium',
      testIgnore: ['**/*.setup.ts', '**/auth-state.spec.ts'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testMatch: crossBrowserFrameworkTests,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testMatch: crossBrowserFrameworkTests,
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
