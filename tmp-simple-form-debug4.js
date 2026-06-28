const { chromium } = require('playwright');
(async() => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Simple Form Demo');
    await page.waitForURL(/simple-form-demo/);
    await page.waitForSelector('#showInput', { state: 'visible', timeout: 10000 });

    const info = await page.evaluate(() => {
        const input = document.querySelector('#user-message');
        const button = document.querySelector('#showInput');
        const message = document.querySelector('#message');
        const scripts = Array.from(document.querySelectorAll('script')).map(s => ({ src: s.src || null, inline: s.src ? null : s.textContent.slice(0, 500) }));
        return {
            input: input ? { outer: input.outerHTML, value: input.value, placeholder: input.placeholder, visible: input.offsetParent !== null } : null,
            button: button ? { outer: button.outerHTML, visible: button.offsetParent !== null, onclick: button.onclick ? button.onclick.toString() : null } : null,
            message: message ? { outer: message.outerHTML, text: message.innerText, visible: message.offsetParent !== null } : null,
            containsShowInput: document.documentElement.innerHTML.includes('showInput'),
            containsMessage: document.documentElement.innerHTML.includes('message'),
            sampleScripts: scripts.filter(s => s.inline && (s.inline.includes('showInput') || s.inline.includes('message') || s.inline.includes('Welcome to TestMu AI'))).slice(0, 10),
        };
    });

    console.log('INFO', JSON.stringify(info, null, 2));

    await page.click('#showInput');
    await page.waitForTimeout(2000);
    const after = await page.evaluate(() => {
        const message = document.querySelector('#message');
        const userMessage = document.querySelector('#user-message');
        return {
            clickResult: message ? message.innerText : null,
            bodyHas: document.body.innerText.includes('Welcome to TestMu AI'),
            title: document.title,
            htmlSnippet: userMessage ? userMessage.outerHTML : null
        };
    });
    console.log('AFTER', JSON.stringify(after, null, 2));
    await browser.close();
})();