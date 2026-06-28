const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(500);
    await page.click('text=Submit');
    await page.waitForTimeout(500);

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

    const visibleCount = await page.locator('form#seleniumform select[name="country"]:visible').count();
    console.log('VISIBLE COUNT', visibleCount);
    const visibleLocator = page.locator('form#seleniumform select[name="country"]:visible').first();
    console.log('SELECT VISIBLE INIT', await visibleLocator.evaluate(el => el.value));
    await visibleLocator.selectOption('US');
    console.log('SELECT VISIBLE AFTER', await visibleLocator.evaluate(el => el.value));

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