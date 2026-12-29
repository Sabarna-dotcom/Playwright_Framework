
import { chromium } from '@playwright/test';

async function globalSetup() {
  console.log('\n========== GLOBAL SETUP STARTED ==========');

  const baseURL =
    process.env.UI_BASE_URL || 'https://automationexercise.com';

  const browser = await chromium.launch();

  try {
    const page = await browser.newPage();

    const response = await page.goto(baseURL, {
      waitUntil: 'domcontentloaded',
    });

    if (!response || !response.ok()) {
      throw new Error(
        `Application health check failed. Status: ${response?.status()}`
      );
    }

    process.env.GLOBAL_SETUP_STATUS = 'PASSED';

    console.log('Application health check successful.');
    console.log('Global setup completed.');
  } finally {
    await browser.close();
  }

  console.log('========== GLOBAL SETUP FINISHED ==========\n');
}

export default globalSetup;
