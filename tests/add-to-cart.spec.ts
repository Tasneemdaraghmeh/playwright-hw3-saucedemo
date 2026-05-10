import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Add to Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await inventoryPage.goto();
  });

  test('should add one item to cart and verify it', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');

    await inventoryPage.verifyCartBadgeCount(1);

    await inventoryPage.openCart();

    await cartPage.verifyItemInCart('Sauce Labs Backpack');
    await cartPage.verifyCartItemCount(1);
  });

  test('should add multiple items to cart and verify them', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');

    await inventoryPage.verifyCartBadgeCount(2);

    await inventoryPage.openCart();

    await cartPage.verifyItemInCart('Sauce Labs Backpack');
    await cartPage.verifyItemInCart('Sauce Labs Bike Light');
    await cartPage.verifyCartItemCount(2);
  });
});
