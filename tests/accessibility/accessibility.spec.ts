import { test, expect } from '../../fixtures/base.fixture';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Accessibility scanning (WCAG 2.1 A/AA)', () => {
  test('scans the demo homepage and attaches an accessibility report', async ({
    accessibility,
  }, testInfo) => {
    const results = await accessibility.scan();

    await accessibility.attachReport(results, testInfo);
    testInfo.annotations.push({
      type: 'accessibility-baseline',
      description: `${results.violations.length} violation(s), ${results.incomplete.length} incomplete check(s)`,
    });

    expect(results.testEngine.name).toBe('axe-core');
    expect(results.passes.length + results.violations.length).toBeGreaterThan(0);
  });

  test('scans the product listing and attaches an accessibility report', async ({
    appPage,
    accessibility,
  }, testInfo) => {
    const productsPage = new ProductsPage(appPage);
    await productsPage.openProducts();

    const results = await accessibility.scan();
    await accessibility.attachReport(results, testInfo);
    testInfo.annotations.push({
      type: 'accessibility-baseline',
      description: `${results.violations.length} violation(s), ${results.incomplete.length} incomplete check(s)`,
    });

    expect(results.testEngine.name).toBe('axe-core');
    expect(results.passes.length + results.violations.length).toBeGreaterThan(0);
  });

  test('passes a controlled accessible HTML fixture', async ({
    appPage,
    accessibility,
  }, testInfo) => {
    await appPage.setContent(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Accessible account form</title>
  </head>
  <body>
    <header>
      <nav aria-label="Main navigation">
        <a href="#main-content">Skip to content</a>
      </nav>
    </header>
    <main id="main-content">
      <h1>Account details</h1>
      <form>
        <label for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email">
        <button type="submit">Save details</button>
      </form>
    </main>
  </body>
</html>`);

    const results = await accessibility.scan();
    await accessibility.attachReport(results, testInfo);
    accessibility.assertNoViolations(results);
    expect(results.violations).toHaveLength(0);
  });
});
