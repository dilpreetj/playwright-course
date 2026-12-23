// spec: specs/guest-cart-checkout.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import CartPage from '../../pages/cart.page';
import ProductPage from '../../pages/product.page';
import ShopPage from '../../pages/shop.page';

test.use({
  baseURL: 'https://practice-react.sdetunicorns.com',
  storageState: { cookies: [], origins: [] },
});

const dellInspiron = 'Dell Inspiron 3000 15.6" Touchscreen Laptop - Black (Intel Core i5-1035G1/256GB SSD/8GB RAM/Windows 11 S)';

test.describe('Guest cart and checkout', { tag: '@smoke' }, () => {
  test('Update quantity from the cart', async ({ page }) => {
    const shopPage = new ShopPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // Start fresh as a logged-out visitor, add one Dell Inspiron 3000 to the cart, and open the cart page.
    await shopPage.navigate();
    await shopPage.productName(dellInspiron).getByRole('link').click();
    await productPage.addToCartBtn().click();
    await cartPage.navigate();

    // The cart shows one unit and matching subtotal and grand total.
    await expect(cartPage.quantityInput()).toHaveValue('1');
    await expect(cartPage.lineSubtotal()).toHaveText('$800.00');
    await expect(cartPage.grandTotal()).toContainText('$800.00');

    // Increase the cart quantity by one using the cart quantity control.
    await cartPage.increaseQtyBtn().click();

    // The quantity updates to 2, and the line subtotal and grand total update without adding a second product row.
    await expect(cartPage.quantityInput()).toHaveValue('2');
    await expect(cartPage.lineSubtotal()).toHaveText('$1600.00');
    await expect(cartPage.grandTotal()).toContainText('$1600.00');
    await expect(cartPage.itemRows()).toHaveCount(1);

    // Decrease the quantity by one.
    await cartPage.decreaseQtyBtn().click();

    // The quantity returns to 1 and the subtotal and grand total return to the unit price.
    await expect(cartPage.quantityInput()).toHaveValue('1');
    await expect(cartPage.lineSubtotal()).toHaveText('$800.00');
    await expect(cartPage.grandTotal()).toContainText('$800.00');
  });
});
