const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    // Simple Form
    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.locator('input#user-message').fill('Welcome to TestMu AI');
    await page.locator('button#showInput').click();
    await page.waitForTimeout(2000);
    const simple = await page.evaluate(() => {
        const matches = Array.from(document.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('Welcome to TestMu AI')).map(el => ({ tag: el.tagName, id: el.id || null, className: el.className || null, text: el.innerText.trim().slice(0, 200), visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden', outer: el.outerHTML.slice(0, 300) }));
        return { matches, messageById: document.querySelector('#message') ? { tag: document.querySelector('#message').tagName, text: document.querySelector('#message').innerText.trim(), outer: document.querySelector('#message').outerHTML.slice(0, 300), visible: document.querySelector('#message').offsetParent !== null && window.getComputedStyle(document.querySelector('#message')).display !== 'none' } : null };
    });
    console.log('SIMPLE', JSON.stringify(simple, null, 2));

    // Input Form
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(1000);
    const inputForm = await page.evaluate(() => {
        const sel = document.querySelector('form#seleniumform select[name="country"]');
        const success = Array.from(document.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('Thanks for contacting us')).map(el => ({ tag: el.tagName, id: el.id || null, className: el.className || null, visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden', outer: el.outerHTML.slice(0, 300), text: el.innerText.trim().slice(0, 200) }));
        const pSuccess = document.querySelector('form#seleniumform p.success-msg');
        return {
            select: sel ? { value: sel.value, outer: sel.outerHTML.slice(0, 300), visible: sel.offsetParent !== null, changed: sel.selectedOptions ? Array.from(sel.selectedOptions).map(o => ({ value: o.value, text: o.text })) : [] } : null,
            success,
            pSuccess: pSuccess ? { visible: pSuccess.offsetParent !== null, outer: pSuccess.outerHTML.slice(0, 300), text: pSuccess.innerText.trim(), className: pSuccess.className } : null,
            allP: Array.from(document.querySelectorAll('p')).slice(0, 20).map(el => ({ tag: el.tagName, className: el.className, visible: el.offsetParent !== null, text: el.innerText.trim().slice(0, 100) })),
        };
    });
    console.log('INPUT_FORM', JSON.stringify(inputForm, null, 2));
    await browser.close();
})();