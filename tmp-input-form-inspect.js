const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const before = await page.evaluate(() => {
        const form = document.querySelector('#demoForm') || document.querySelector('form');
        return {
            url: location.href,
            formCount: document.querySelectorAll('form').length,
            formId: form ? form.id : null,
            formOuter: form ? form.outerHTML.slice(0, 400) : null,
            invalidBefore: form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ tag: el.tagName, id: el.id, name: el.name, placeholder: el.placeholder, type: el.type, outer: el.outerHTML.slice(0, 200) })) : null,
            success: (() => {
                const el = document.querySelector('p.success-msg');
                return el ? { outer: el.outerHTML, text: el.innerText, className: el.className, visible: el.offsetParent !== null, display: window.getComputedStyle(el).display, visibility: window.getComputedStyle(el).visibility } : null;
            })(),
            submitButtons: Array.from(document.querySelectorAll('button, input[type=submit]')).map(el => ({ tag: el.tagName, text: el.innerText || el.value || '', id: el.id, className: el.className, type: el.type || null, visible: el.offsetParent !== null }))
        };
    });
    console.log('BEFORE', JSON.stringify(before, null, 2));

    await page.locator('#name').fill('Vaishnavi');
    await page.locator('#inputEmail4').fill('vlawand@deloitte.com');
    await page.locator('#company').fill('ACME Corp');
    await page.locator('#websitename').fill('https://example.com');
    await page.locator('#inputCity').fill('Mumbai');
    await page.locator('#inputAddress1').fill('123 Main St');
    await page.locator('#inputAddress2').fill('Apt 101');
    await page.locator('#inputState').fill('MH');
    await page.locator('#inputZip').fill('400001');
    await page.locator('select[name="country"]').selectOption({ label: 'United States' });

    const afterFill = await page.evaluate(() => {
        const form = document.querySelector('#demoForm') || document.querySelector('form');
        return {
            invalidAfter: form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ tag: el.tagName, id: el.id, name: el.name, placeholder: el.placeholder, type: el.type, outer: el.outerHTML.slice(0, 200) })) : null,
            countryValue: document.querySelector('select[name="country"]') ? document.querySelector('select[name="country"]').value : null,
            success: (() => {
                const el = document.querySelector('p.success-msg');
                return el ? { outer: el.outerHTML, text: el.innerText, className: el.className, visible: el.offsetParent !== null, display: window.getComputedStyle(el).display } : null;
            })()
        };
    });
    console.log('AFTER_FILL', JSON.stringify(afterFill, null, 2));

    await page.click('text=Submit');
    await page.waitForTimeout(3000);
    const finalState = await page.evaluate(() => {
        const el = document.querySelector('p.success-msg');
        const form = document.querySelector('#demoForm') || document.querySelector('form');
        return {
            success: el ? { outer: el.outerHTML, text: el.innerText, className: el.className, visible: el.offsetParent !== null, display: window.getComputedStyle(el).display, visibility: window.getComputedStyle(el).visibility } : null,
            invalidAfterSubmit: form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ tag: el.tagName, id: el.id, name: el.name, placeholder: el.placeholder, type: el.type })) : null,
            bodyText: document.body.innerText.slice(0, 1000)
        };
    });
    console.log('AFTER_SUBMIT', JSON.stringify(finalState, null, 2));
    await browser.close();
})();