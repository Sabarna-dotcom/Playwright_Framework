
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

    test('Verify products navigation using Header component', async ({ appPage }) => {
        const header = new Header(appPage);

        await header.navigateToProducts();

        await expect(appPage).toHaveURL(/products/);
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
        const links = await appPage.locator('.navbar-nav a').evaluateAll(anchors =>
            anchors.map(anchor => ({
                text: anchor.textContent?.trim(),
                href: anchor.getAttribute('href'),
                ariaLabel: anchor.getAttribute('aria-label')
            }))
        );

        console.log('HEADER LINKS:', links);
    });

});
