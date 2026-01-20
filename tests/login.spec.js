// @ts-check
import { test, expect } from '@playwright/test';
import LoginPage from '../src/pages/loginPage.js';
import loginTestData from '../src/data/loginTestData.json';
import { log } from 'node:console';
import { BASE_URL } from '../src/config/config.js';

test('Login with empty > invalid > valid', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.waitForPageLoad();

  await loginPage.clearLoginForm();

  // Empty credentials
  await loginPage.login('', '');
  const emailWarning = await loginPage.getEmailWarning();
  const passwordWarning = await loginPage.getPasswordWarning();
  expect(emailWarning.trim()).toBe(loginTestData.expectedMessages.errors.emailRequired);
  expect(passwordWarning.trim()).toBe(loginTestData.expectedMessages.errors.passwordRequired);
  // dialog will be shown
  expect(loginPage.loginErrorDialog).toBeVisible();
  const loginErrorMsg1 = await loginPage.getLoginErrorDialogMessage();
  expect(loginErrorMsg1.trim()).toBe(loginTestData.expectedMessages.errors.dialogError);
  // close dialog
  await loginPage.confirmLoginErrorDialog();
  

  // Invalid credentials - wrong credentials
  await loginPage.clearLoginForm();
  await loginPage.login(loginTestData.login.invalidCredentials.email, loginTestData.login.invalidCredentials.password);
  const loginErrorMsg2 = await loginPage.alertMessages.first().textContent();
  expect(loginErrorMsg2.trim()).toBe(loginTestData.expectedMessages.errors.invalidCredentials);

  // Valid login
  await loginPage.clearLoginForm();
  await loginPage.login(loginTestData.login.validCredentials.staging.email, loginTestData.login.validCredentials.staging.password);

  // Verify successful login by checking the URL or presence of a specific element
  const dashboardUrl = BASE_URL.concat(loginTestData.successLoginNextPage.dashboardUrl);
  expect(page.url()).toBe(dashboardUrl);
  expect(await page.locator("//h1[@class='text-dark fw-bolder my-0 fs-2']").textContent()).toBe(loginTestData.successLoginNextPage.header);
  expect(await loginPage.getPageTitle()).toBe(loginTestData.successLoginNextPage.dashboard);

});