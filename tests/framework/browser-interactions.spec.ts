import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.describe('Browser Interaction Coverage', () => {
  test('Fill inputs, select dropdowns, check checkboxes and radio buttons', async ({
    page,
  }) => {
    await page.setContent(
      '<label for="email">Email</label><input id="email" />' +
      '<label for="country">Country</label>' +
      '<select id="country"><option value="in">India</option><option value="uk">UK</option></select>' +
      '<label><input type="checkbox" id="terms" /> Accept terms</label>' +
      '<label><input type="radio" name="plan" value="standard" /> Standard</label>',
    );

    await page.getByLabel('Email').fill('tester@example.com');
    await page.getByLabel('Country').selectOption('in');
    await page.getByLabel('Accept terms').check();
    await page.getByLabel('Standard').check();

    await expect(page.getByLabel('Email')).toHaveValue('tester@example.com');
    await expect(page.getByLabel('Country')).toHaveValue('in');
    await expect(page.getByLabel('Accept terms')).toBeChecked();
    await expect(page.getByLabel('Standard')).toBeChecked();
  });

  test('Hover and keyboard interactions', async ({ page }) => {
    await page.setContent(
      '<div id="hover-target" onmouseenter="document.querySelector(\'#hover-result\').textContent=\'Hovered\'">Move mouse here</div>' +
      '<p id="hover-result">Not hovered</p><input id="keyboard" value="Playwright" />',
    );

    await page.locator('#hover-target').hover();
    await expect(page.locator('#hover-result')).toHaveText('Hovered');

    const input = page.locator('#keyboard');
    await input.press('End');
    await input.press('!');
    await expect(input).toHaveValue('Playwright!');
  });

  test('Accept a browser dialog', async ({ page }) => {
    await page.setContent('<button id="alert">Show alert</button>');
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toBe('Framework dialog');
      await dialog.accept();
    });

    await page.locator('#alert').evaluate((element) => {
      element.addEventListener('click', () => window.alert('Framework dialog'));
    });
    await page.locator('#alert').click();
  });

  test('Interact with an iframe', async ({ page }) => {
    await page.setContent(
      '<iframe id="details" srcdoc="<p id=&quot;frame-message&quot;>Inside frame</p>"></iframe>',
    );

    await expect(
      page.frameLocator('#details').locator('#frame-message'),
    ).toHaveText('Inside frame');
  });

  test('Upload a file', async ({ page }) => {
    await page.setContent('<input type="file" id="attachment" />');

    await page.locator('#attachment').setInputFiles({
      name: 'sample.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Playwright file upload'),
    });

    await expect(page.locator('#attachment')).toHaveValue(/sample\.txt/);
  });

  test('Download a generated file', async ({ page }, testInfo) => {
    await page.setContent(
      '<a id="download" href="data:text/plain,report-content" download="report.txt">Download report</a>',
    );

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const download = await downloadPromise;
    const filePath = testInfo.outputPath(download.suggestedFilename());

    await download.saveAs(filePath);
    expect(await readFile(filePath, 'utf8')).toBe('report-content');
  });

  test('Open and validate a new tab', async ({ page }) => {
    await page.setContent(
      '<button id="open-child" type="button" onclick="window.open(\'about:blank\', \'playwrightFrameworkChild\')">Open child tab</button>',
    );

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open child tab' }).click();
    const popup = await popupPromise;

    await popup.setContent(
      '<!doctype html><html><head><title>Child tab</title></head><body><p>Opened</p></body></html>',
    );

    await expect(popup).toHaveTitle('Child tab');
    await expect(popup.locator('body')).toContainText('Opened');
    await popup.close();
  });

  test('Drag an element and drop it into a target', async ({ page }) => {
    await page.setContent(
      '<div id="source" draggable="true">Drag me</div>' +
      '<div id="target" ondragover="event.preventDefault()" ondrop="event.preventDefault(); this.textContent=\'Dropped\'">Drop here</div>',
    );

    await page.locator('#source').dragTo(page.locator('#target'));
    await expect(page.locator('#target')).toHaveText('Dropped');
  });

  test('Browser back and forward navigation', async ({ page }) => {
    // Serve both pages locally so browser history does not depend on external
    // websites or data: URL navigation support.
    await page.route('https://framework.test/**', async (route) => {
      const pathname = new URL(route.request().url()).pathname;
      const body =
        pathname === '/page-one'
          ? '<!doctype html><html><body><h1>First page</h1><a href="/page-two">Go to second page</a></body></html>'
          : '<!doctype html><html><body><h1>Second page</h1><a href="/page-one">Go to first page</a></body></html>';

      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body,
      });
    });

    await page.goto('https://framework.test/page-one');
    await page.getByRole('link', { name: 'Go to second page' }).click();
    await expect(page).toHaveURL('https://framework.test/page-two');
    await expect(page.locator('h1')).toHaveText('Second page');

    await page.goBack();
    await expect(page).toHaveURL('https://framework.test/page-one');
    await expect(page.locator('h1')).toHaveText('First page');

    await page.goForward();
    await expect(page).toHaveURL('https://framework.test/page-two');
    await expect(page.locator('h1')).toHaveText('Second page');
  });

  test('Locate and interact with an element inside Shadow DOM', async ({
    page,
  }) => {
    await page.setContent(
      '<div id="shadow-host"></div>' +
      '<script>const root = document.querySelector(\'#shadow-host\').attachShadow({mode: \'open\'}); root.innerHTML = \'<button id="shadow-action">Shadow action</button>\';</script>',
    );

    await page.getByRole('button', { name: 'Shadow action' }).click();
    await expect(
      page.getByRole('button', { name: 'Shadow action' }),
    ).toBeVisible();
  });
});
