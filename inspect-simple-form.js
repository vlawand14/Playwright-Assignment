const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Simple Form Demo');
    await page.waitForSelector('input[placeholder*="Message"], input[placeholder*="Enter"], input#user-message', { timeout: 10000 });
    const placeholderInput = await page.$('input[placeholder*="Message"], input[placeholder*="Enter"], input#user-message');
    console.log('input exists', !!placeholderInput);
    if (placeholderInput) {
        console.log('input attrs', await placeholderInput.evaluate(el => ({ outerHTML: el.outerHTML, value: el.value, placeholder: el.placeholder, id: el.id, name: el.name })));
        await placeholderInput.fill('Welcome to TestMu AI');
    }
    const button = page.locator('button', { hasText: 'Get Checked Value' });
    console.log('button count', await button.count());
    if (await button.count()) await button.first().click();
    await page.waitForTimeout(1000);
    const bodyText = await page.evaluate(() => document.body.innerText);
    console.log('BODY TEXT:', bodyText.slice(0, 1000));
    const found = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('body *')).filter(el => el.textContent && el.textContent.includes('Your Message')).map(el => ({ tag: el.tagName, text: el.textContent.trim().slice(0, 200), visible: el.offsetParent !== null, outerHTML: el.outerHTML.substring(0, 200) }));
    });
    console.log('Your Message elements', JSON.stringify(found, null, 2));
    const candidates = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('body *')).filter(el => el.textContent && el.textContent.match(/Your Message|Welcome to/)).map(el => ({ tag: el.tagName, text: el.textContent.trim().slice(0, 200), visible: el.offsetParent !== null, outerHTML: el.outerHTML.substring(0, 200) }));
    });
    console.log('matching outputs', JSON.stringify(candidates, null, 2));
    await browser.close();
})();