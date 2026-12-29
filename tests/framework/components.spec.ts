import { test, expect } from '../../fixtures/base.fixture';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

test.describe('Component Object Model Tests', () => {
  test('Verify header navigation components', async ({ appPage }) => {
    const header = new Header(appPage);

    await expect(header.homeLink).toBeVisible();
    await expect(header.productsLink).toBeVisible();
    await expect(header.cartLink).toBeVisible();
    await expect(header.signupLoginLink).toBeVisible();
  });

  test('Verify products navigation using Header component', async ({ page }) => {
    // Keep this component-navigation test isolated from the public demo site's
    // occasional interstitial redirect. The Header POM remains the real class;
    // only the page content and destination response are locally controlled.
    await page.route('**/*', async (route) => {
      const requestUrl = new URL(route.request().url());

      if (requestUrl.pathname === '/products') {
        await route.fulfill({
          status: 200,
          contentType: 'text/html',
          body: '<!doctype html><html><head><title>Products</title></head><body><h1>Products page</h1></body></html>',
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><head><title>Framework Navigation Fixture</title></head><body><nav class="navbar-nav"><a href="/products">Products</a></nav><main><h1>Home page</h1></main></body></html>',
      });
    });

    await page.goto('/');
    const header = new Header(page);

    await header.navigateToProducts();

    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByRole('heading', { name: 'Products page' })).toBeVisible();
  });

  test('Verify footer visibility', async ({ appPage }) => {
    const footer = new Footer(appPage);

    await footer.scrollToFooter();

    await expect(footer.footer).toBeVisible();
    await expect(footer.subscriptionHeading).toBeVisible();
  });

  test('Verify subscription input', async ({ appPage }) => {
    const footer = new Footer(appPage);

    await footer.scrollToFooter();

    await expect(footer.emailInput).toBeVisible();
    await expect(footer.subscribeButton).toBeVisible();
  });

  test('Inspect header navigation links', async ({ appPage }) => {
    const links = await appPage.locator('.navbar-nav a').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        text: anchor.textContent?.trim(),
        href: anchor.getAttribute('href'),
        ariaLabel: anchor.getAttribute('aria-label'),
      })),
    );

    console.log('HEADER LINKS:', links);
  });
});
