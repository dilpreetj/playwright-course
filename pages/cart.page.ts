import { Page, Locator } from '@playwright/test';
import UploadComponent from './component/upload.component';

class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/cart');
  }

  uploadComponent() {
    return new UploadComponent(this.page);
  }

  itemRows(): Locator {
    return this.page.getByRole('table').getByRole('row').filter({
      has: this.page.getByRole('button', { name: '+' }),
    });
  }

  quantityInput(): Locator {
    return this.page.getByRole('table').getByRole('textbox');
  }

  increaseQtyBtn(): Locator {
    return this.page.getByRole('table').getByRole('button', { name: '+' });
  }

  decreaseQtyBtn(): Locator {
    return this.page.getByRole('table').getByRole('button', { name: '-' });
  }

  lineSubtotal(): Locator {
    return this.itemRows().getByRole('cell').nth(4);
  }

  grandTotal(): Locator {
    return this.page.getByRole('heading', { name: /Grand Total/ });
  }
}

export default CartPage;