import {test, expect} from '@playwright/test'
test("validating Double click mouse action",async({page})=>{


    await page.goto("file:///C:/SeleniumWebElements/Doubleclick.html");
    await page.waitForTimeout(2000);
    await page.locator("//p[text()='PLEASE DOUBLE CLICK HERE']").dblclick();

        await page.waitForTimeout(7000);

})