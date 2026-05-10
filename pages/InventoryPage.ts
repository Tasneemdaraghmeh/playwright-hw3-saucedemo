import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async addItemByName(itemName: string) {
    const item = this.page.locator('.inventory_item').filter({
      hasText: itemName,
    });

    await item.locator('button').click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async verifyCartBadgeCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async sortByAZ() {
    await this.sortDropdown.selectOption('az');
  }

  async sortByPriceHighToLow() {
    await this.sortDropdown.selectOption('hilo');
  }

  async getItemNames(): Promise<string[]> {
    return await this.itemNames.allTextContents();
  }

  async getItemPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '')));
  }
}
