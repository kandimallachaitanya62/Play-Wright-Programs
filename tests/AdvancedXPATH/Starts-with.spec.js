import {test,expect} from '@playwright/test'
test("my test case is handiling  starts-with Xpath",async ({page})=>{

  //Case1: //tagName[@starts-with(@attribute,attributestartingconstant']


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[starts-with(@name,'txtU')]").fill("selenium");
    await page.locator("//input[starts-with(@name,'txtP')]").fill("selenium");
    await page.locator("//input[starts-with(@value,'Log')]").click();
    await page.waitForTimeout(5000);
})

