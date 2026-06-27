const { test, expect } = require('@playwright/test');

test('Scenario 1 - Simple Form Demo shows entered message', async({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/');
    await expect(page).toHaveURL(/simple-form-demo/);

    const message = 'Welcome to TestMu AI';

    const input = page.locator('input#user-message');
    await expect(input).toBeVisible({ timeout: 10000 });
    await input.fill(message);

    await page.locator('#showInput').first().click();

    const result = page.locator('p#message').first();
    await expect(result).toHaveText(message, { timeout: 10000 });
});