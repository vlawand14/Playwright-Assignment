const { chromium } = require('@playwright/test');
(async() => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.click('text=Drag & Drop Sliders');
    await page.waitForTimeout(2000);
    const sliders = await page.$$eval('input[type=range]', els => els.map(el => ({
        id: el.id,
        name: el.name,
        min: el.min,
        max: el.max,
        step: el.step,
        value: el.value,
        display: el.offsetWidth,
        outerHTML: el.outerHTML,
    })));
    console.log(JSON.stringify(sliders, null, 2));
    await browser.close();
})();