import { test, expect } from 'playwright/test'

test('Verify Error Message', async function ({ page }) {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder('Username').fill('Admin');

    await page.getByPlaceholder('Password').fill("wrongpassword");

    await page.locator("button[type='submit']").click();

    await page.waitForTimeout(4000);

    const errorMessage = await page.locator("//p[contains(@class,'alert-content-text')]").textContent();

    console.log("Error Message is: " + errorMessage);

    expect(errorMessage.includes("Invalid")).toBeTruthy();
    expect(errorMessage === "Invalid credentials").toBeTruthy();



})