const { chromium } = require('playwright');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Simple Form Demo');
    await page.waitForURL(/simple-form-demo/);
    await page.waitForSelector('input#user-message', { state: 'visible', timeout: 10000 });
    const input = page.locator('input#user-message').first();
    console.log('input count', await page.locator('input#user-message').count());
    console.log('input visible', await input.isVisible());
    await input.fill('Welcome to TestMu AI');
    console.log('input value', await input.inputValue());
    await page.locator('#showInput').first().click();
    await page.waitForTimeout(2000);
    const results = await page.evaluate(() => {
        const elems = Array.from(document.querySelectorAll('p#message')).map(el => ({ text: el.innerText, visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden', outer: el.outerHTML }));
        return elems;
    });
    console.log('p#message entries', JSON.stringify(results, null, 2));
    const body = await page.evaluate(() => document.body.innerText.slice(0, 1000));
    console.log('body preview:', body);
    await browser.close();
})();