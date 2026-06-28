const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);
    const structure = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const forms = Array.from(document.querySelectorAll('form')).map((form, idx) => ({
            idx,
            id: form.id || null,
            name: form.name || null,
            visible: visible(form),
            outer: form.outerHTML.slice(0, 400),
            visibleInputs: Array.from(form.querySelectorAll('input, select, textarea')).filter(visible).map(el => ({ tag: el.tagName, id: el.id || null, name: el.name || null, type: el.type || el.tagName.toLowerCase(), placeholder: el.placeholder || null, value: el.value || null, outer: el.outerHTML.slice(0, 200) })),
            visibleButtons: Array.from(form.querySelectorAll('button, input[type=submit]')).filter(visible).map(el => ({ tag: el.tagName, id: el.id || null, type: el.type || null, text: el.innerText || el.value || null, outer: el.outerHTML.slice(0, 200) }))
        }));
        const buttons = Array.from(document.querySelectorAll('button, input[type=submit]')).filter(visible).map((btn, idx) => ({
            idx,
            tag: btn.tagName,
            id: btn.id || null,
            type: btn.type || null,
            text: btn.innerText || btn.value || null,
            outer: btn.outerHTML.slice(0, 200),
            closestForm: (() => { const f = btn.closest('form'); return f ? { id: f.id || null, name: f.name || null, visible: visible(f), outer: f.outerHTML.slice(0, 200) } : null; })()
        }));
        return { url: location.href, forms, buttons };
    });
    console.log(JSON.stringify(structure, null, 2));
    await browser.close();
})();