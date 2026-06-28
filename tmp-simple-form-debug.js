const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    const info = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        return {
            url: location.href,
            title: document.title,
            placeholderInputs: Array.from(document.querySelectorAll('input[placeholder], textarea[placeholder]')).map(el => ({ id: el.id || null, name: el.name || null, placeholder: el.placeholder, visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
            buttons: Array.from(document.querySelectorAll('button, input[type=button], input[type=submit]')).map(el => ({ id: el.id || null, type: el.type || null, text: (el.innerText || el.value || '').trim(), visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
            divs: Array.from(document.querySelectorAll('div, span, p')).filter(el => el.innerText && el.innerText.includes('Welcome to TestMu AI')).map(el => ({ tag: el.tagName, className: el.className, text: el.innerText.slice(0, 200), visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
        };
    });
    console.log(JSON.stringify(info, null, 2));
    await page.locator('input#user-message').fill('Welcome to TestMu AI');
    await page.locator('button#showInput').click();
    await page.waitForTimeout(1000);
    const after = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const messageElem = document.querySelector('#message');
        return {
            messageText: messageElem ? messageElem.innerText : null,
            messageVisible: messageElem ? visible(messageElem) : null,
            messageDisplay: messageElem ? window.getComputedStyle(messageElem).display : null,
            messageVisibility: messageElem ? window.getComputedStyle(messageElem).visibility : null,
            bodyText: document.body.innerText.slice(0, 2000),
            anyMatching: Array.from(document.querySelectorAll('div, span, p')).filter(el => el.innerText.includes('Welcome to TestMu AI')).map(el => ({ tag: el.tagName, className: el.className, text: el.innerText.slice(0, 200), visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
        };
    });
    console.log(JSON.stringify(after, null, 2));
    await browser.close();
})();