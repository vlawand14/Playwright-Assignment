const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(1000);

    const before = await page.evaluate(() => {
        const selects = Array.from(document.querySelectorAll('form#seleniumform select[name="country"]'));
        return selects.map((el, idx) => ({
            idx,
            visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden',
            value: el.value,
            outer: el.outerHTML.slice(0, 200),
            selectedOptions: Array.from(el.selectedOptions).map(o => ({ value: o.value, text: o.text, disabled: o.disabled })),
        }));
    });

    console.log('BEFORE', JSON.stringify(before, null, 2));

    const visibleLocator = page.locator('form#seleniumform select[name="country"]:visible').first();
    console.log('VISIBLE SELECT COUNT', await page.locator('form#seleniumform select[name="country"]:visible').count());
    await visibleLocator.selectOption('US');
    console.log('AFTER SELECT VISIBLE value', await visibleLocator.evaluate(el => el.value));
    const after = await page.evaluate(() => {
        const selects = Array.from(document.querySelectorAll('form#seleniumform select[name="country"]'));
        return selects.map((el, idx) => ({
            idx,
            value: el.value,
            selectedOptions: Array.from(el.selectedOptions).map(o => ({ value: o.value, text: o.text })),
        }));
    });
    console.log('AFTER', JSON.stringify(after, null, 2));

    await browser.close();
})();