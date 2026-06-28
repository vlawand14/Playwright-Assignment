const { chromium } = require('playwright');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Simple Form Demo');
    await page.waitForURL(/simple-form-demo/);
    await page.waitForSelector('input#user-message', { state: 'visible', timeout: 10000 });
    const input = await page.$('input#user-message');
    console.log('input exists', !!input);
    await page.evaluate(() => {
        const input = document.querySelector('input#user-message');
        if (input) {
            input.value = 'Welcome to TestMu AI';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    const beforeMessage = await page.evaluate(() => document.querySelector('p#message') ? .innerText);
    console.log('before message:', JSON.stringify(beforeMessage));
    const showInput = await page.$('#showInput');
    console.log('showInput exists', !!showInput);
    await page.evaluate(() => {
        const button = document.querySelector('#showInput');
        if (button) {
            button.click();
        }
    });
    await page.waitForTimeout(2000);
    const afterMessage = await page.evaluate(() => document.querySelector('p#message') ? .innerText);
    console.log('after message:', JSON.stringify(afterMessage));
    const bodyText = await page.evaluate(() => document.body.innerText.includes('Welcome to TestMu AI'));
    console.log('body contains message', bodyText);
    await browser.close();
})();