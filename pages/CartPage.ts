import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async verifyItemInCart(itemName: string) {
    await expect(
      this.page.locator('.cart_item').filter({ hasText: itemName })
    ).toBeVisible();
  }

  async verifyCartItemCount(count: number) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeItemByName(itemName: string) {
    const item = this.page.locator('.cart_item').filter({
      hasText: itemName,
    });

    await item.locator('button').click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
