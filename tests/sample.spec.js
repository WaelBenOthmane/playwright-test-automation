const { test, expect } = require('@playwright/test')

test('My First Test', async function ({ page }) {

    expect(12).toBe(12);

})


test.skip('My Second Test', async function ({ page }) {
    expect(100).toBe(101);
})

test('My Third Test', async function ({ page }) {
    expect(2.0).toBe(2.0);
})

test('My Fourth Test', async function ({ page }) {
    expect("Wael QA Engineer").toContain("QA");
    expect(true).toBeTruthy();
})

test('My Fifth Test', async function ({ page }) {
    expect(false).toBeFalsy();
})

test.only('My Sixth Test', async function ({ page }) {
    expect("Wael Ben Othmane".includes("Othmane")).toBeTruthy();
})
