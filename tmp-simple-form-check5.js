const { chromium } = require('playwright');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/', { waitUntil: 'networkidle' });
    await page.waitForSelector('#showInput', { state: 'visible', timeout: 10000 });

    const dupeIds = await page.evaluate(() => {
        const ids = Array.from(document.querySelectorAll('[id]')).map(el => el.id);
        const dupes = ids.filter((id, index) => id && ids.indexOf(id) !== index);
        const uniqueDupes = Array.from(new Set(dupes));
        return uniqueDupes.map(id => ({ id, count: ids.filter(v => v === id).length, elements: Array.from(document.querySelectorAll('#' + CSS.escape(id))).map(el => ({ tag: el.tagName, outer: el.outerHTML.slice(0, 200), visible: el.offsetParent !== null && window.getComputedStyle(el).display !== 'none' && window.getComputedStyle(el).visibility !== 'hidden' })) }));
    });

    const eventInfo = await page.evaluate(() => {
        const button = document.querySelector('#showInput');
        return {
            hasButton: !!button,
            buttonOuter: button ? button.outerHTML : null,
            onclick: button ? button.getAttribute('onclick') : null,
            hasListener: button ? !!(button.onclick) : null,
            globalNames: Object.getOwnPropertyNames(window).filter(name => name.toLowerCase().includes('showinput') || name.toLowerCase().includes('message')).slice(0, 100)
        };
    });

    console.log('DUPES', JSON.stringify(dupeIds, null, 2));
    console.log('EVENTS', JSON.stringify(eventInfo, null, 2));

    const resultsBefore = await page.evaluate(() => {
        const input = document.querySelector('input#user-message');
        const msg = document.querySelector('p#message');
        return {
            inputVal: input ? input.value : null,
            getById: document.getElementById('user-message') ? document.getElementById('user-message').outerHTML : null,
            messageText: msg ? msg.innerText : null,
            messageOuter: msg ? msg.outerHTML : null,
        };
    });
    console.log('BEFORE', JSON.stringify(resultsBefore, null, 2));
    console.log('showInput count', await page.locator('#showInput').count());

    await page.fill('input#user-message', 'Welcome to TestMu AI');
    console.log('input filled value', await page.locator('input#user-message').inputValue());

    await page.click('#showInput');
    await page.waitForTimeout(2000);

    const resultsAfter = await page.evaluate(() => {
        const input = document.querySelector('input#user-message');
        const msg = document.querySelector('p#message');
        return {
            inputVal: input ? input.value : null,
            getById: document.getElementById('user-message') ? document.getElementById('user-message').outerHTML : null,
            messageText: msg ? msg.innerText : null,
            messageOuter: msg ? msg.outerHTML : null,
        };
    });
    console.log('AFTER', JSON.stringify(resultsAfter, null, 2));

    await browser.close();
})();