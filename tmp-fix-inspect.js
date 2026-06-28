const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Simple Form Demo');
    await page.waitForTimeout(1000);

    const simpleForm = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        return {
            url: location.href,
            buttons: Array.from(document.querySelectorAll('button, input[type=button], input[type=submit]')).map(el => ({ tag: el.tagName, type: el.type || null, id: el.id || null, text: (el.innerText || el.value || '').trim(), visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
            inputs: Array.from(document.querySelectorAll('input, textarea')).map(el => ({ tag: el.tagName, type: el.type || null, id: el.id || null, name: el.name || null, placeholder: el.placeholder || null, visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
            resultCandidates: Array.from(document.querySelectorAll('div, p, span')).filter(el => el.innerText.includes('Welcome to TestMu AI')).map(el => ({ tag: el.tagName, visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
        };
    });
    console.log('SIMPLE FORM', JSON.stringify(simpleForm, null, 2));

    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
        const setValue = (selector, value) => {
            const el = document.querySelector(selector);
            if (el) { el.value = value;
                el.dispatchEvent(new Event('change', { bubbles: true })); }
        };
        setValue('form#seleniumform input#name', 'Vaishnavi');
        setValue('form#seleniumform input#inputEmail4', 'vlawand@deloitte.com');
        setValue('form#seleniumform input#inputPassword4', 'Password123');
        setValue('form#seleniumform input#company', 'ACME Corp');
        setValue('form#seleniumform input#websitename', 'https://example.com');
        setValue('form#seleniumform input#inputCity', 'Mumbai');
        setValue('form#seleniumform input#inputAddress1', '123 Main St');
        setValue('form#seleniumform input#inputAddress2', 'Apt 101');
        setValue('form#seleniumform input#inputState', 'MH');
        setValue('form#seleniumform input#inputZip', '400001');
        const sel = document.querySelector('form#seleniumform select[name="country"]');
        if (sel) { sel.value = 'US';
            sel.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    await page.click('form#seleniumform button:has-text("Submit")');
    await page.waitForTimeout(2000);

    const inputForm = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        return {
            url: location.href,
            country: (() => {
                const sel = document.querySelector('form#seleniumform select[name="country"]');
                return sel ? { value: sel.value, visible: visible(sel), selectedOptions: Array.from(sel.selectedOptions).map(o => ({ value: o.value, text: o.text })) } : null;
            })(),
            successMessages: Array.from(document.querySelectorAll('p.success-msg, div.success-msg, span.success-msg')).map(el => ({ text: el.innerText, className: el.className, visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
            allP: Array.from(document.querySelectorAll('p')).slice(0, 20).map(el => ({ className: el.className, visible: visible(el), text: el.innerText.slice(0, 100) })),
            forms: Array.from(document.querySelectorAll('form')).map(el => ({ id: el.id || null, visible: visible(el), outer: el.outerHTML.slice(0, 200) })),
        };
    });
    console.log('INPUT FORM', JSON.stringify(inputForm, null, 2));

    await browser.close();
})();