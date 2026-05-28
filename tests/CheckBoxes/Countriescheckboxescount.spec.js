import {test,expect} from '@playwright/test'

test("validating the check boxes count on the page",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/Country Check box.html");
    await page.waitForTimeout(3000);
    //await page.locator("//input[5]").check();
   let c= await page.locator("//input").count();
   console.log("The check boxes count is :"+c);

    await page.waitForTimeout(3000);

})