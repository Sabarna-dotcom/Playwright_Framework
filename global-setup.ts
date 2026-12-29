import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { loadEnvironmentConfig } from './config/environment';

export const GLOBAL_SETUP_MARKER = path.join(
  tmpdir(),
  'playwright-framework-v1-global-setup.json',
);

async function globalSetup(): Promise<void> {
  console.log('\n========== GLOBAL SETUP STARTED ==========');

  const environment = loadEnvironmentConfig();
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();
    const response = await page.goto(environment.UI_BASE_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    });

    if (!response || !response.ok()) {
      throw new Error(
        'Application health check failed. HTTP status: ' +
          String(response?.status()),
      );
    }

    await mkdir(path.dirname(GLOBAL_SETUP_MARKER), { recursive: true });
    await writeFile(
      GLOBAL_SETUP_MARKER,
      JSON.stringify({
        status: 'PASSED',
        checkedAt: new Date().toISOString(),
        url: environment.UI_BASE_URL,
      }, null, 2),
      'utf8',
    );

    console.log('Application health check successful.');
  } finally {
    await browser.close();
  }

  console.log('========== GLOBAL SETUP FINISHED ==========\n');
}

export default globalSetup;
