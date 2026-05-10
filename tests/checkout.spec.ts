import { test } from '@playwright/test';
import dotenv from 'dotenv';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

dotenv.config();

test.describe('Checkout Feature', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await inventoryPage.goto();
  });

  test('should checkout one item successfully', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.openCart();

    await cartPage.verifyCartItemCount(1);
    await cartPage.checkout();

    await checkoutPage.fillCheckoutInfo(
      process.env.FIRST_NAME!,
      process.env.LAST_NAME!,
      process.env.POSTAL_CODE!
    );

    await checkoutPage.finishCheckout();

    await checkoutPage.verifyCheckoutComplete();
  });

  test('should checkout multiple items successfully', async () => {
    await inventoryPage.addItemByName('Sauce Labs Backpack');
    await inventoryPage.addItemByName('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await cartPage.verifyCartItemCount(2);
    await cartPage.checkout();

    await checkoutPage.fillCheckoutInfo(
      process.env.FIRST_NAME!,
      process.env.LAST_NAME!,
      process.env.POSTAL_CODE!
    );

    await checkoutPage.finishCheckout();

    await checkoutPage.verifyCheckoutComplete();
  });
});
