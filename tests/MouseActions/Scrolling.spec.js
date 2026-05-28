import {test,expect} from '@playwright/test'
test("validating scrolling mouse action",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0,550);
    await page.waitForTimeout(7000);

    await page.locator("//a[text()='Become an Affiliate']").click();
        await page.waitForTimeout(7000);


})