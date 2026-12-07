import { test, expect } from '@playwright/test';
import PageObjectManager from '../pages/PageObjectManager';

test('logs in and verifies the shop home page', async ({ page }) => {
  const poManager = new PageObjectManager(page);

  await poManager.loginPage.goto(poManager.testData.url);
  await poManager.loginPage.login(poManager.testData.email, poManager.testData.password);

  await expect(page).toHaveURL(/#\/dashboard\/dash/);
  await poManager.loginPage.verifySignin();

  await poManager.loginPage.signOut();
  await poManager.loginPage.verifySignOut();

});
