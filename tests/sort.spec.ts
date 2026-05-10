import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Sort Feature', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    inventoryPage = new InventoryPage(page);

    await inventoryPage.goto();
  });

  test('should sort items from A to Z', async () => {
    await inventoryPage.sortByAZ();

    const actualNames = await inventoryPage.getItemNames();
    const expectedNames = [...actualNames].sort();

    expect(actualNames).toEqual(expectedNames);
  });

  test('should sort items by price from high to low', async () => {
    await inventoryPage.sortByPriceHighToLow();

    const actualPrices = await inventoryPage.getItemPrices();
    const expectedPrices = [...actualPrices].sort((a, b) => b - a);

    expect(actualPrices).toEqual(expectedPrices);
  });
});
