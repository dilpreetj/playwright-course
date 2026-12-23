import { test, expect } from '@playwright/test';
import OrderPage from '../pages/order.page';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com' });

const email = 'your-email@example.com';
const password = 'YourPassword1!';

test.describe('Orders', () => {
  let token: string;
  let orderId: string | undefined;

  test.beforeEach(async ({ request, page }) => {
    const response = await request.post('/api/test/user/login', { data: { email, password } });
    expect(response.status()).toBe(200);

    token = (await response.json()).token;
    await page.addInitScript((value) => localStorage.setItem('token', value), token);
  });

  test.afterEach(async ({ request }) => {
    if (orderId) {
      const response = await request.delete(`/api/test/order/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      expect(response.status()).toBe(200);
      orderId = undefined;
    }
  });

  test('Open my orders without the login form', async ({ page }) => {
    const orderPage = new OrderPage(page);

    const ordersResponsePromise = page.waitForResponse('**/api/test/order');
    await orderPage.navigate();
    await expect(page).toHaveURL(/\/order/);

    const ordersResponse = await ordersResponsePromise;
    expect(ordersResponse.status()).toBe(200);
  });

  test('Order made by the API shows on the orders page', async ({ request, page }) => {
    const productsResponse = await request.get('/api/test/products');
    const [product] = await productsResponse.json();

    const orderResponse = await request.post('/api/test/order/offline', {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        country: 'Canada',
        region: 'Ontario',
        address1: '1 Test Street',
        contact: '0000000000',
        total: product.price,
        items: [{ _id: product._id, name: product.name, unitprice: product.price, quantity: 1 }],
      },
    });
    expect(orderResponse.status()).toBe(200);
    const order = await orderResponse.json();
    orderId = order._id;

    const orderPage = new OrderPage(page);
    await orderPage.navigate();
    await orderPage.orderButton(order._id).click();
    await expect(orderPage.itemName(product.name)).toBeVisible();
  });

  test('Order of two products made by the API shows both names on the orders page', async ({ request, page }) => {
    const productsResponse = await request.get('/api/test/products');
    const [first, second] = await productsResponse.json();

    const orderResponse = await request.post('/api/test/order/offline', {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        country: 'Canada',
        region: 'Ontario',
        address1: '1 Test Street',
        contact: '0000000000',
        total: first.price + second.price,
        items: [
          { _id: first._id, name: first.name, unitprice: first.price, quantity: 1 },
          { _id: second._id, name: second.name, unitprice: second.price, quantity: 1 },
        ],
      },
    });
    expect(orderResponse.status()).toBe(200);
    const order = await orderResponse.json();
    orderId = order._id;

    const orderPage = new OrderPage(page);
    await orderPage.navigate();
    await orderPage.orderButton(order._id).click();
    await expect(orderPage.itemName(first.name)).toBeVisible();
    await expect(orderPage.itemName(second.name)).toBeVisible();
  });
});
