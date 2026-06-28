const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const selects = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('select[name="country"]')).map((el, idx) => ({
            idx,
            visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden',
            value: el.value,
            selectedIndex: el.selectedIndex,
            outer: el.outerHTML.slice(0, 1000),
            options: Array.from(el.options).slice(0, 10).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled }))
        }));
    });
    console.log(JSON.stringify(selects, null, 2));

    const handles = await page.locator('select[name="country"]').elementHandles();
    console.log('locator count', handles.length);
    for (let i = 0; i < handles.length; i++) {
        const visible = await handles[i].evaluate(el => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden');
        console.log('handle', i, 'visible', visible);
    }

    await browser.close();
})();