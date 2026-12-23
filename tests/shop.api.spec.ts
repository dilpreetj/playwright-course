import { test, expect } from '@playwright/test';
import ShopPage from '../pages/shop.page';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com' });

test.describe('Shop', () => {
  test('Shop shows the products from the API', async ({ page }) => {
    const shopPage = new ShopPage(page);

    const responsePromise = page.waitForResponse('**/api/test/products');
    await shopPage.navigate();
    const response = await responsePromise;
    expect(response.status()).toBe(200);

    const products = await response.json();
    expect(products.length).toBeGreaterThan(0);

    for (const product of products) {
      await expect(shopPage.productName(product.name)).toBeVisible();
    }

    await expect(shopPage.noResultsTxt).toBeHidden();
  });
});
