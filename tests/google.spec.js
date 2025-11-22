import { test, expect } from '@playwright/test'

test('Verify Application Title', async function ({ page }) {

    await page.goto("http://www.google.com")

    const url = await page.url();

    console.log("Url of the page is " + url);

    const title = await page.title();

    console.log("Title of the page is:" + title);

    await expect(page).toHaveTitle("Google");

}) 