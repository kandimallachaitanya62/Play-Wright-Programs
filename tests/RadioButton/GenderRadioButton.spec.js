import {test,expect} from '@playwright/test'
test("checking the Radio buttons",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/Gender Radio  Button.html");
    await page.waitForTimeout(3000);
    await page.locator("//input[@value='female']").click();
    await page.waitForTimeout(3000);


})