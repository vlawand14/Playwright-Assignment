const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);
    const fields = await page.evaluate(() => {
        const form = document.querySelector('#demoForm') || document.querySelector('form');
        const inputs = Array.from((form || document).querySelectorAll('input, textarea, select'))
            .map(el => ({ tag: el.tagName, id: el.id, name: el.name, type: el.type || el.tagName.toLowerCase(), placeholder: el.placeholder || null, required: el.required, value: el.value, visible: el.offsetParent !== null, outer: el.outerHTML.slice(0, 200) }));
        return { url: location.href, inputs, formOuter: form ? .outerHTML.slice(0, 500) || null };
    });
    console.log(JSON.stringify(fields, null, 2));
    await browser.close();
})();