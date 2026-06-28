const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);
    const info = await page.evaluate(() => {
        const selects = Array.from(document.querySelectorAll('select[name="country"]')).map((el, i) => ({
            index: i,
            visible: el.offsetParent !== null,
            value: el.value,
            selectedIndex: el.selectedIndex,
            outer: el.outerHTML.slice(0, 800),
            options: Array.from(el.options).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled }))
        }));
        return { url: location.href, count: selects.length, selects };
    });
    console.log(JSON.stringify(info, null, 2));
    const country = page.locator('select[name="country"]');
    console.log('locator count', await country.count());
    const firstSelect = country.first();
    await firstSelect.selectOption({ label: 'United States' });
    await page.waitForTimeout(1000);
    const after = await page.evaluate(() => {
        const el = document.querySelector('select[name="country"]');
        return el ? { value: el.value, selectedIndex: el.selectedIndex, options: Array.from(el.options).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled })) } : null;
    });
    console.log(JSON.stringify(after, null, 2));
    await browser.close();
})();