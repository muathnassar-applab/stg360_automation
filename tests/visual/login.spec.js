import { test, expect } from '@playwright/test';
import LoginPage from '../../src/pages/loginPage.js';
import { log } from 'node:console';

test('Login looks correct', async ({ page }) => {
    const loginPage = new LoginPage(page);
    // ✅ Change this to your page
    await page.goto(
        "file:///D:/stg360_automation/demoHtml/index.html",
         { waitUntil: 'networkidle' });

    // Optional: stabilize UI (hide carets, avoid animations)
    await page.addStyleTag({
        content: `
        *, *::before, *::after { 
          transition: none !important; 
          animation: none !important; 
          caret-color: transparent !important;
        }
      `
    });

    // If your page has dynamic parts, prefer a stable element instead of fullPage
    // e.g. await page.locator('main').waitFor();
    await expect(page).toHaveScreenshot('login.png', {
        fullPage: true,
        // If tiny rendering differences happen across machines, you can relax:
        // maxDiffPixelRatio: 0.01,
    });
});

