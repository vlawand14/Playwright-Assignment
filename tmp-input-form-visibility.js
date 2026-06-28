const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);
    const locators = await page.locator('input, select, textarea').elementHandles();
    const items = [];
    for (const handle of locators) {
        const info = await page.evaluate(el => ({
            tag: el.tagName,
            id: el.id,
            name: el.name,
            type: el.type || el.tagName.toLowerCase(),
            placeholder: el.placeholder || null,
            required: el.required || false,
            value: el.value || null,
            hidden: el.hidden || false,
            outerHTML: el.outerHTML.slice(0, 200),
            display: window.getComputedStyle(el).display,
            visibility: window.getComputedStyle(el).visibility,
            opacity: window.getComputedStyle(el).opacity,
            clientRects: el.getClientRects().length,
            offsetParent: el.offsetParent !== null,
            offsetWidth: el.offsetWidth,
            offsetHeight: el.offsetHeight
        }), handle);
        info.visibleByPlaywright = await handle.isVisible();
        items.push(info);
    }
    const labels = await page.evaluate(() => Array.from(document.querySelectorAll('label')).map(el => ({ text: el.innerText.trim(), htmlFor: el.htmlFor, outerHTML: el.outerHTML.slice(0, 200) })));
    console.log(JSON.stringify({ url: page.url(), count: items.length, items, labels }, null, 2));
    await browser.close();
})();