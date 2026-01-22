import { test, expect } from '@playwright/test';
import path from 'node:path';

test('Page load time should be under 3 seconds', async ({ page }) => {
  const filePath = path.resolve('tests/visual/demo.html');

  const start = Date.now();

  await page.goto(`file://${filePath}`, {
    waitUntil: 'load', // waits for full page load
  });

  const loadTime = Date.now() - start;

  console.log(`Page load time: ${loadTime} ms`);

  expect(loadTime).toBeLessThanOrEqual(3000);
});
