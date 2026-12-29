import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { loadEnvironmentConfig } from './config/environment';

dotenv.config();

const environment = loadEnvironmentConfig();

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',

  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',

  // Tests must be independently executable. Use explicit serial groups only
  // when a scenario genuinely has an execution-order dependency.
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    ['./reporters/CustomReporter.ts', {
      outputFile: 'test-results/custom-report.json',
    }],
    ['blob', { outputDir: 'blob-report' }],
  ],

  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },

  use: {
    baseURL: environment.UI_BASE_URL,
    headless: environment.HEADLESS,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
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
      testIgnore: ['**/*.setup.ts', '**/auth-state.spec.ts'],
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: ['**/*.setup.ts', '**/auth-state.spec.ts'],
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
