import { test, expect } from '@playwright/test'

test('Valid Login', async function ({ page }) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder('Username').type("Admin", { delay: 300 });
    await page.locator("input[placeholder='Password']").type("admin123", { delay: 200 });
    await page.locator("//button[@type='submit']").click();

    await expect(page).toHaveURL(/dashboard/);
    await page.locator("//img[@src='/web/index.php/pim/viewPhoto/empNumber/7']").click();

    await page.getByText("Logout").click();

    await expect(page).toHaveURL(/login/);
})