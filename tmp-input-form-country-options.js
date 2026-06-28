const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const formDetails = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('form')).map((form, index) => ({
            index,
            id: form.id || null,
            name: form.name || null,
            visible: form.offsetParent !== null,
            outer: form.outerHTML.slice(0, 600),
            children: Array.from(form.querySelectorAll('input, select, textarea, button')).map(el => ({
                tag: el.tagName,
                id: el.id || null,
                name: el.name || null,
                type: el.type || el.tagName.toLowerCase(),
                placeholder: el.placeholder || null,
                text: el.innerText || el.value || null,
                visible: el.offsetParent !== null,
                outer: el.outerHTML.slice(0, 200)
            }))
        }));
    });
    console.log(JSON.stringify(formDetails, null, 2));

    const countryOptions = await page.evaluate(() => {
        const sel = document.querySelector('select[name="country"]');
        if (!sel) return null;
        return Array.from(sel.options).map(o => ({ value: o.value, label: o.label, selected: o.selected, disabled: o.disabled }));
    });
    console.log('COUNTRY OPTIONS:', JSON.stringify(countryOptions, null, 2));

    await browser.close();
})();