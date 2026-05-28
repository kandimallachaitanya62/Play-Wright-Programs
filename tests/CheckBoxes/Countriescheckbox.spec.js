import {test,expect} from '@playwright/test'

test("validating the check boxes on the page",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/Country Check box.html");
    await page.waitForTimeout(3000);
    // await page.locator("//input[5]").check();
    // await page.waitForTimeout(3000);

})