const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Simple Form Demo');
    await page.waitForTimeout(1000);
    const simpleForm = await page.evaluate(() => {
        const info = {};
        info.url = location.href;
        info.title = document.title;
        info.messageInputs = Array.from(document.querySelectorAll('input, textarea')).map(el => ({ tag: el.tagName, type: el.type || null, id: el.id || null, name: el.name || null, placeholder: el.placeholder || null, visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden', outer: el.outerHTML.slice(0, 200) }));
        info.buttons = Array.from(document.querySelectorAll('button, input[type=button], input[type=submit]')).map(el => ({ tag: el.tagName, type: el.type || null, id: el.id || null, name: el.name || null, text: el.innerText || el.value || null, visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden', outer: el.outerHTML.slice(0, 200) }));
        info.results = Array.from(document.body.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('Welcome to TestMu AI')).map(el => ({ tag: el.tagName, outer: el.outerHTML.slice(0, 200) }));
        return info;
    });
    console.log('SIMPLE FORM INFO', JSON.stringify(simpleForm, null, 2));

    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(1000);
    const inputForm = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const info = {};
        info.url = location.href;
        info.form = document.querySelector('form#seleniumform') ? { id: 'seleniumform', visible: visible(document.querySelector('form#seleniumform')), outer: document.querySelector('form#seleniumform').outerHTML.slice(0, 400) } : null;
        info.selects = Array.from(document.querySelectorAll('select[name="country"]')).map(el => ({ visible: visible(el), value: el.value, outer: el.outerHTML.slice(0, 200), selectedOptions: Array.from(el.selectedOptions).map(o => ({ text: o.text, value: o.value })) }));
        info.buttons = Array.from(document.querySelectorAll('button, input[type=button], input[type=submit]')).map(el => ({ visible: visible(el), text: el.innerText || el.value || null, outer: el.outerHTML.slice(0, 200) }));
        info.success = Array.from(document.querySelectorAll('p.success-msg, div.success-msg, span.success-msg')).map(el => ({ visible: visible(el), outer: el.outerHTML.slice(0, 200), text: el.innerText, className: el.className }));
        return info;
    });
    console.log('INPUT FORM INFO', JSON.stringify(inputForm, null, 2));

    await browser.close();
})();