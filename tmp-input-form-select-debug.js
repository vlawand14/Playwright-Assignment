const { chromium } = require('playwright');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(3000);
    const data = await page.evaluate(() => {
        const selects = Array.from(document.querySelectorAll('select[name="country"]')).map(el => ({
            outer: el.outerHTML.slice(0, 1000),
            value: el.value,
            visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden',
            closestFormId: el.closest('form') ? el.closest('form').id : null,
            closestFormVisible: el.closest('form') ? (el.closest('form').offsetParent !== null && window.getComputedStyle(el.closest('form')).display !== 'none' && window.getComputedStyle(el.closest('form')).visibility !== 'hidden') : null,
            path: el.closest('form') ? el.closest('form').outerHTML.slice(0, 200) : null
        }));
        return selects;
    });
    console.log(JSON.stringify(data, null, 2));
    await browser.close();
})();