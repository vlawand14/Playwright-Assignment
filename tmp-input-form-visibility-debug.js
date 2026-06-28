const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const report = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const fields = ['input#name', 'input#inputEmail4', 'input#inputPassword4', 'input#company', 'input#websitename', 'select[name="country"]', 'input#inputCity', 'input#inputAddress1', 'input#inputAddress2', 'input#inputState', 'input#inputZip'];
        return {
            pageUrl: location.href,
            formCount: document.querySelectorAll('form').length,
            visibleFormCount: Array.from(document.querySelectorAll('form')).filter(visible).length,
            forms: Array.from(document.querySelectorAll('form')).map((form, idx) => ({
                idx,
                id: form.id || null,
                visible: visible(form),
                invalid: form.querySelectorAll(':invalid').length,
                inputs: Array.from(form.querySelectorAll('input, select')).map(el => ({
                    tag: el.tagName,
                    type: el.type || el.tagName.toLowerCase(),
                    id: el.id || null,
                    name: el.name || null,
                    placeholder: el.placeholder || null,
                    value: el.value || null,
                    visible: visible(el),
                    outer: el.outerHTML.slice(0, 200),
                })),
            })),
            fieldMatches: fields.map(sel => ({
                selector: sel,
                count: document.querySelectorAll(sel).length,
                visibleCount: Array.from(document.querySelectorAll(sel)).filter(visible).length,
                values: Array.from(document.querySelectorAll(sel)).map(el => ({
                    value: el.value,
                    visible: visible(el),
                    outer: el.outerHTML.slice(0, 200),
                })),
            })),
            visibleButton: (() => {
                const btn = Array.from(document.querySelectorAll('button, input[type=submit]')).find(visible);
                return btn ? { outer: btn.outerHTML.slice(0, 200), visible: visible(btn) } : null;
            })(),
        };
    });
    console.log(JSON.stringify(report, null, 2));
    await browser.close();
})();