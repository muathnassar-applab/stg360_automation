import BasePage from './basePage.js';
import loginTestData from '../data/loginTestData.json';
import { BASE_URL } from '../config/config.js';
import { log } from 'node:console';


export default class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.url = BASE_URL.concat(loginTestData.url);

    // Define locators
    this.emailInput = this.page.locator('input[name="email"]');
    this.emailWarning = this.page.locator('[data-field="email"]');

    this.passwordInput = this.page.locator('input[name="password"]');
    this.passwordWarning = this.page.locator('[data-field="password"]');
    this.loginButton = this.page.locator('#login_submit');

    this.loginErrorDialog = this.page.locator('.swal2-popup');
    this.loginErrorDialogMsg = this.page.locator('#swal2-html-container');
    this.confirmDialogButton = this.page.getByRole('button', { name: 'Ok, got it!' });

    //alert msgs
    this.alertMessages = this.page.locator('.alert.alert-danger li');
  }

  async open() {
    this.goto(this.url);
  }
  
  async clearLoginForm() {
    await this.fillInput(this.emailInput, '');
    await this.fillInput(this.passwordInput, '');
  }

  async login(email, password) {
    await this.fillInput(this.emailInput, email);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getEmailWarning() {
    return await this.emailWarning.textContent();
  }

  async getPasswordWarning() {
    return await this.passwordWarning.textContent();
  }

  async getLoginErrorDialogMessage() {
    return await this.loginErrorDialogMsg.textContent();
  }

  async confirmLoginErrorDialog() {
    await this.clickElement(this.confirmDialogButton);
  }
}