const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);
    await page.locator('#name').fill('Vaishnavi');
    await page.locator('#inputEmail4').fill('vlawand@deloitte.com');
    await page.locator('#inputPassword4').fill('Password123');
    await page.locator('#company').fill('ACME Corp');
    await page.locator('#websitename').fill('https://example.com');
    await page.locator('input#inputCity').fill('Mumbai');
    await page.locator('input#inputAddress1').fill('123 Main St');
    await page.locator('input#inputAddress2').fill('Apt 101');
    await page.locator('input#inputState').fill('MH');
    await page.locator('input#inputZip').fill('400001');
    await page.evaluate(() => {
        const select = document.querySelector('select[name="country"]');
        if (select) {
            select.value = 'US';
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    const selectMeta = await page.evaluate(() => {
        const el = document.querySelector('select[name="country"]');
        return el ? { value: el.value, selectedIndex: el.selectedIndex, options: Array.from(el.options).map(o => ({ value: o.value, label: o.label, selected: o.selected })) } : null;
    });
    console.log('selectMeta', JSON.stringify(selectMeta, null, 2));
    const invalidBefore = await page.evaluate(() => {
        const form = document.querySelector('#seleniumform');
        return form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ tag: el.tagName, id: el.id, name: el.name, placeholder: el.placeholder, type: el.type })) : [];
    });
    console.log('invalidBefore', JSON.stringify(invalidBefore, null, 2));
    await page.click('button:has-text("Submit")');
    await page.waitForTimeout(3000);
    const success = await page.evaluate(() => {
        const el = document.querySelector('p.success-msg');
        return el ? { outer: el.outerHTML, text: el.innerText, className: el.className, visible: el.offsetParent !== null, display: window.getComputedStyle(el).display, visibility: window.getComputedStyle(el).visibility } : null;
    });
    console.log('success', JSON.stringify(success, null, 2));
    const invalidAfter = await page.evaluate(() => {
        const form = document.querySelector('#seleniumform');
        return form ? Array.from(form.querySelectorAll(':invalid')).map(el => ({ tag: el.tagName, id: el.id, name: el.name, placeholder: el.placeholder, type: el.type })) : [];
    });
    console.log('invalidAfter', JSON.stringify(invalidAfter, null, 2));
    await browser.close();
})();