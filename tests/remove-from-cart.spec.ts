import { test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Remove From Cart Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await inventoryPage.goto();
  });

  test('should add one item, remove it, and verify cart is empty', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');

    await inventoryPage.verifyCartBadgeCount(1);

    await inventoryPage.openCart();

    await cartPage.verifyCartItemCount(1);

    await cartPage.removeItemByName('Sauce Labs Backpack');

    await cartPage.verifyCartItemCount(0);
  });

  test('should add multiple items, remove them one by one, and verify cart status', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');

    await inventoryPage.verifyCartBadgeCount(2);

    await inventoryPage.openCart();

    await cartPage.verifyCartItemCount(2);

    await cartPage.removeItemByName('Sauce Labs Backpack');

    await cartPage.verifyCartItemCount(1);
    await cartPage.verifyItemInCart('Sauce Labs Bike Light');

    await cartPage.removeItemByName('Sauce Labs Bike Light');

    await cartPage.verifyCartItemCount(0);
  });
});
