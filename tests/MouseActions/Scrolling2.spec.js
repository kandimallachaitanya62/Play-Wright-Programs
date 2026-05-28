import {test,expect} from '@playwright/test'
test("validating scrolling mouse action",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(5000);
    await page.locator("//a[text()='Become an Affiliate']").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    await page.locator("//a[text()='Become an Affiliate']").click();
    await page.waitForTimeout(9000);


})