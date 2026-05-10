import { test as setup } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';

dotenv.config();

setup('login and save browser state', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    process.env.VALID_USERNAME!,
    process.env.VALID_PASSWORD!
  );

  await loginPage.verifyLoginSuccess();

  await page.context().storageState({
    path: 'storageState.json',
  });
});
