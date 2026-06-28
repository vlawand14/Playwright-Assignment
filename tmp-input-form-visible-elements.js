const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const visibleElements = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const elements = Array.from(document.querySelectorAll('input, select, textarea, button')).filter(visible).map(el => ({
            tag: el.tagName,
            id: el.id || null,
            name: el.name || null,
            type: el.type || el.tagName.toLowerCase(),
            placeholder: el.placeholder || null,
            value: el.value || null,
            text: el.innerText || null,
            outer: el.outerHTML.slice(0, 200),
        }));
        const selects = Array.from(document.querySelectorAll('select[name="country"]')).map((el, index) => ({
            index,
            visible: visible(el),
            value: el.value,
            selectedIndex: el.selectedIndex,
            outer: el.outerHTML.slice(0, 500),
            options: Array.from(el.options).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled }))
        }));
        return { visibleCount: elements.length, visible: elements, countrySelects: selects };
    });
    console.log(JSON.stringify(visibleElements, null, 2));
    await browser.close();
})();