import { test, expect } from '@playwright/test';
import ShopPage from '../pages/shop.page';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com' });

test.describe('Mocked shop', () => {
  test('Shop shows the mocked products', async ({ page }) => {
    const shopPage = new ShopPage(page);
    const products = [
      { _id: '1', name: 'Mocked Shoes', price: 10, image: [], category: [], tag: [] },
      { _id: '2', name: 'Mocked Hat', price: 20, image: [], category: [], tag: [] },
    ];
    await page.route('**/api/test/products', async (route) => {
      await route.fulfill({ json: products });
    });
    await shopPage.navigate();
    await expect(shopPage.productName('Mocked Shoes')).toBeVisible();
    await expect(shopPage.productName('Mocked Hat')).toBeVisible();
  });

  test('Shop shows a message when there are no products', async ({ page }) => {
    const shopPage = new ShopPage(page);
    await page.route('**/api/test/products', async (route) => {
      await route.fulfill({ json: [] });
    });
    const responsePromise = page.waitForResponse('**/api/test/products');
    await shopPage.navigate();
    const response = await responsePromise;
    expect(await response.json()).toEqual([]);
    await expect(shopPage.noResultsTxt).toBeVisible();
  });
});