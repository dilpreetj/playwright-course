import { Page, Locator } from '@playwright/test';

class ShopPage {
  page: Page;
  noResultsTxt: Locator;

  constructor(page: Page) {
    this.page = page;
    this.noResultsTxt = page.getByRole('heading', { name: 'No results found' });
  }

  async navigate() {
    await this.page.goto('/shop-grid-standard');
  }

  productName(name: string) {
    return this.page.getByRole('heading', { name, exact: true });
  }
}

export default ShopPage;
