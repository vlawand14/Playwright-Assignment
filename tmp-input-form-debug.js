const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const result = await page.evaluate(() => {
        const sel = document.querySelector('select[name="country"]');
        const options = sel ? Array.from(sel.options).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled })) : null;
        return {
            countryExists: !!sel,
            countryValue: sel ? sel.value : null,
            countrySelectedIndex: sel ? sel.selectedIndex : null,
            firstOptions: options ? options.slice(0, 10) : null,
            anyUnitedStates: options ? options.filter(o => o.label.includes('United States') || o.value === 'US') : null,
            submitButton: (() => {
                const btn = Array.from(document.querySelectorAll('button, input[type=submit]')).find(el => (el.innerText || el.value || '').trim() === 'Submit');
                return btn ? { outer: btn.outerHTML.slice(0, 200), visible: btn.offsetParent !== null } : null;
            })(),
            formId: document.querySelector('#seleniumform') ? document.querySelector('#seleniumform').id : null,
            invalidBefore: (() => { const form = document.querySelector('#seleniumform'); return form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ id: el.id, name: el.name, tag: el.tagName, placeholder: el.placeholder })) : []; })(),
        };
    });
    console.log(JSON.stringify(result, null, 2));

    await page.selectOption('select[name="country"]', { label: 'United States' });
    await page.waitForTimeout(500);
    const afterSelect = await page.evaluate(() => {
        const sel = document.querySelector('select[name="country"]');
        return sel ? { value: sel.value, selectedIndex: sel.selectedIndex, selectedLabels: Array.from(sel.selectedOptions).map(o => o.label), selectedValues: Array.from(sel.selectedOptions).map(o => o.value) } : null;
    });
    console.log('AFTER_SELECT', JSON.stringify(afterSelect, null, 2));

    const clickRes = await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button, input[type=submit]')).find(el => (el.innerText || el.value || '').trim() === 'Submit');
        if (!btn) return { clicked: false, reason: 'no-submit' };
        btn.click();
        return { clicked: true };
    });
    console.log('CLICK_RES', JSON.stringify(clickRes, null, 2));
    await page.waitForTimeout(2000);

    const final = await page.evaluate(() => {
        const el = document.querySelector('p.success-msg');
        const form = document.querySelector('#seleniumform');
        return {
            success: el ? { outer: el.outerHTML, text: el.innerText, classname: el.className, visible: el.offsetParent !== null, display: window.getComputedStyle(el).display, visibility: window.getComputedStyle(el).visibility } : null,
            invalidAfterSubmit: form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ id: el.id, name: el.name, tag: el.tagName, placeholder: el.placeholder })) : null,
            countryValue: (() => { const sel = document.querySelector('select[name="country"]'); return sel ? sel.value : null; })(),
        };
    });
    console.log('FINAL', JSON.stringify(final, null, 2));

    await browser.close();
})();