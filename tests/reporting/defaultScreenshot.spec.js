const { test, expect } = require('@playwright/test');

test('Capture default screenshot', async ({ page }) => {

    await page.goto('https://www.nykaa.com/');

    await page.screenshot({ path: 'nykaaHomepage.png' });

});

test.only('Capture fullpage screenshot', async ({ page }) => {

    await page.goto('https://www.zomato.com/', { waitUntil: 'domcontentloaded' });

    await page.screenshot({ path: 'zomatoFullHomepage.png', fullPage: true });
});

test('Capture element screenshot', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    const loginButton = page.locator('#login-button');

    await loginButton.screenshot({
        path: 'login-button.png'
    });

});

test.only('Visual regression test', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveScreenshot('homepage.png');

});