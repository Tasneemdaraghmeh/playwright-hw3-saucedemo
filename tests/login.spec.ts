import { test } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage';

dotenv.config();

test.describe('Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  const invalidUsers = [
    {
      username: process.env.INVALID_USERNAME!,
      password: process.env.INVALID_PASSWORD!,
    },
    {
      username: process.env.VALID_USERNAME!,
      password: process.env.INVALID_PASSWORD!,
    },
  ];

  for (const user of invalidUsers) {
    test(`should not login with invalid data: ${user.username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.login(user.username, user.password);

      await loginPage.verifyLoginError();
    });
  }

  test('should login with valid credentials from env', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      process.env.VALID_USERNAME!,
      process.env.VALID_PASSWORD!
    );

    await loginPage.verifyLoginSuccess();
  });
});
