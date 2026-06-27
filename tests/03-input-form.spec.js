const { test, expect } = require('@playwright/test');

test('Scenario 3 - Input Form Submit validation and success', async({ page }) => {
    test.setTimeout(90000);
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Input Form Submit');

    // Trigger validation by submitting empty form
    await page.click('text=Submit');

    const firstInvalid = await page.evaluate(() => {
        const form = document.querySelector('form#seleniumform');
        if (!form) return null;
        const inv = form.querySelector(':invalid');
        if (!inv) return null;
        return inv.getAttribute('name') || inv.id || inv.placeholder || inv.tagName;
    });
    expect(firstInvalid).not.toBeNull();

    // Fill the visible Input Form Submit fields
    await page.locator('form#seleniumform input#name:visible').fill('Vaishnavi');
    await page.locator('form#seleniumform input#inputEmail4:visible').fill('vlawand@deloitte.com');
    await page.locator('form#seleniumform input#inputPassword4').fill('Password123');
    await page.locator('form#seleniumform input#company').fill('ACME Corp');
    await page.locator('form#seleniumform input#websitename').fill('https://example.com');
    await page.locator('form#seleniumform input#inputCity').fill('Mumbai');
    await page.locator('form#seleniumform input#inputAddress1').fill('123 Main St');
    await page.locator('form#seleniumform input#inputAddress2').fill('Apt 101');
    await page.locator('form#seleniumform input#inputState').fill('MH');
    await page.locator('form#seleniumform input#inputZip').fill('400001');

    const countrySelect = page.locator('select[name="country"]').first();
    await expect(countrySelect).toBeVisible({ timeout: 7000 });
    await countrySelect.selectOption({ value: 'US' });
    await page.evaluate(() => {
        const sel = document.querySelector('select[name="country"]');
        if (sel) {
            sel.value = 'US';
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    await expect(countrySelect).toHaveValue('US', { timeout: 7000 });

    // Submit and verify success text
    await page.locator('button:has-text("Submit")').first().click();
    const success = page.locator('p.success-msg');
    await expect(success).toHaveText(/Thanks for contacting us/i, { timeout: 20000 });
});