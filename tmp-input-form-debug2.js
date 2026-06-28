const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/', { waitUntil: 'networkidle' });
    await page.click('text=Input Form Submit');
    await page.waitForTimeout(2000);

    const info = await page.evaluate(() => {
        const visible = (el) => el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden';
        const nodes = [...document.querySelectorAll('select[name="country"], button[type="submit"], p.success-msg, form#seleniumform')];
        return nodes.map((el) => ({
            tag: el.tagName,
            type: el.type || null,
            id: el.id || null,
            name: el.name || null,
            visible: visible(el),
            outer: el.outerHTML.slice(0, 200),
        }));
    });
    console.log('SELECT/BUTTON/FORM INFO', JSON.stringify(info, null, 2));

    const fields = [
        { selector: 'input#name', value: 'Vaishnavi' },
        { selector: 'input#inputEmail4', value: 'vlawand@deloitte.com' },
        { selector: 'input#inputPassword4', value: 'Password123' },
        { selector: 'input#company', value: 'ACME Corp' },
        { selector: 'input#websitename', value: 'https://example.com' },
        { selector: 'input#inputCity', value: 'Mumbai' },
        { selector: 'input#inputAddress1', value: '123 Main St' },
        { selector: 'input#inputAddress2', value: 'Apt 101' },
        { selector: 'input#inputState', value: 'MH' },
        { selector: 'input#inputZip', value: '400001' },
    ];
    for (const field of fields) {
        const locator = page.locator(field.selector).first();
        const count = await locator.count();
        console.log(`FILL ${field.selector} count=${count}`);
        await locator.fill(field.value);
        console.log(`FILLED ${field.selector} value=${await locator.inputValue()}`);
    }

    const countryLocator = page.locator('select[name="country"]:visible').first();
    console.log('COUNTRY_VISIBLE_COUNT', await countryLocator.count());
    await countryLocator.selectOption('US');
    console.log('COUNTRY_VALUE_AFTER_SELECT', await countryLocator.inputValue());
    const firstSelect = page.locator('select[name="country"]').first();
    console.log('COUNTRY_FIRST_VALUE', await firstSelect.inputValue());

    const visibleSubmit = page.locator('button[type="submit"]:visible').first();
    console.log('VISIBLE_SUBMIT_COUNT', await visibleSubmit.count());
    console.log('VISIBLE_SUBMIT_TEXT', await visibleSubmit.innerText());
    await visibleSubmit.click();
    await page.waitForTimeout(2000);

    const successCount = await page.locator('p.success-msg').count();
    const successVisCount = await page.locator('p.success-msg:visible').count();
    console.log('SUCCESS_COUNT', successCount, 'SUCCESS_VISIBLE_COUNT', successVisCount);
    for (let i = 0; i < successCount; i++) {
        const loc = page.locator('p.success-msg').nth(i);
        console.log(`SUCCESS[${i}] class=${await loc.getAttribute('class')} visible=${await loc.isVisible()} text=${await loc.innerText()}`);
    }

    const invalidAfterSubmit = await page.locator('form#seleniumform >> :invalid').evaluateAll((els) => els.map(el => ({ id: el.id, name: el.name, tag: el.tagName, placeholder: el.placeholder })));
    console.log('INVALID_AFTER_SUBMIT', JSON.stringify(invalidAfterSubmit, null, 2));

    await browser.close();
})();