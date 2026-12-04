const { test, expect } = require('@playwright/test');

test('test01', async ({ page }) => {
    await page.goto('https://www.naukri.com/');
    await expect(page).toHaveTitle('Jobs - Recruitment - Job Search -  Employment - Job Vacancies - Naukri.com');
})


