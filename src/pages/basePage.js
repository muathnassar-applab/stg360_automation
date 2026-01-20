export default class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = 30000;
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async waitForElement(locator, timeout = this.timeout) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async clickElement(locator, timeout = this.timeout) {
    await this.waitForElement(locator, timeout);
    await locator.click();
  }

  async fillInput(locator, text, clearFirst = true) {
    await this.waitForElement(locator);
    if (clearFirst) {
      await locator.clear();
    }
    await locator.fill(text);
  }

  async getElementText(locator) {
    await this.waitForElement(locator);
    return await locator.textContent();
  }

  async isElementVisible(locator) {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name, options = {}) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${name}_${timestamp}.png`;
    
    const defaultOptions = {
      path: `screenshots/${filename}`,
      fullPage: true,
      ...options
    };
    
    await this.page.screenshot(defaultOptions);
    console.log(`Screenshot saved: ${defaultOptions.path}`);
    return defaultOptions.path;
  }

  async takeFailureScreenshot(testName) {
    const safeName = testName.replace(/[^a-zA-Z0-9]/g, '_');
    return await this.takeScreenshot(`FAILED_${safeName}`);
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async waitForURL(urlText, timeout = this.timeout) {
    await this.page.waitForURL(`**/*${urlText}*`, { timeout });
  }

  async scrollToElement(locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async handleDialog(accept = true) {
    this.page.on('dialog', async (dialog) => {
      if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }
}