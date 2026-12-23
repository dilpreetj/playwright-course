import { Page } from '@playwright/test';

class OrderPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/order');
  }

  orderButton(id: string) {
    return this.page.getByRole('button', { name: `Order: ${id}` });
  }

  itemName(name: string) {
    return this.page.getByRole('cell', { name, exact: true }).filter({ visible: true });
  }
}

export default OrderPage;
