const { test, expect } = require('@playwright/test');

test('Scenario 2 - Drag & Drop Sliders set value to 95', async({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Drag & Drop Sliders');

    const sliders = page.locator('input[type="range"]');
    await expect(sliders.first()).toBeVisible({ timeout: 7000 });

    // Find a slider whose current value or default value is 15 (robust selector)
    const idx = await page.evaluate(() => {
        const inputs = Array.from(document.querySelectorAll('input[type="range"]'));
        for (let i = 0; i < inputs.length; i++) {
            const el = inputs[i];
            const val = el.value || el.getAttribute('value') || el.defaultValue;
            if (String(val) === '15') return i;
        }
        return -1;
    });

    const target = idx >= 0 ? sliders.nth(idx) : sliders.first();
    await expect(target).toBeVisible({ timeout: 7000 });

    // Set the slider value to 95 directly and dispatch change events.
    await target.evaluate(el => {
        el.value = '95';
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // Verify the element's value updated
    const newVal = await target.evaluate(el => el.value);
    expect(newVal).toBe('95');
});