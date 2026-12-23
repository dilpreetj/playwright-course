import { Page, Locator } from '@playwright/test';

class ProductPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  addToCartBtn(): Locator {
    return this.page.getByRole('button', { name: 'Add To Cart' });
  }
}

export default ProductPage;
