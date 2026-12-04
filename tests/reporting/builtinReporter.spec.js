const { test, expect } = require('@playwright/test');

test('test01', async ({ page }) => {
    await page.goto('https://www.naukri.com/');
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search -  Employment - Job Vacancies - Naukri.com');
})

test('test02', async ({ page }) => {
    await page.goto('https://in.linkedin.com/');
    await expect(page).toHaveTitle('LinkedIn India: Log In or Sign Up');
})

test('test03', async ({ page }) => {
    await page.goto('https://www.foundit.in/');
    await expect(page).toHaveTitle('8,00,000+ Jobs in India: Apply for December 2026 Hiring | foundit (Formerly Monster)');
})


