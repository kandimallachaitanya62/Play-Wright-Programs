import {test,expect} from '@playwright/test'
test("my test case is handiling  contains xpath",async ({page})=>{

  //Case2: //tagName[@contains(@attribute,attributeanyconstant']


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[contains(@name,'ame')]").fill("selenium");
    await page.locator("//input[contains(@name,'ord')]").fill("selenium");
    await page.locator("//input[contains(@value,'og')]").click();
    await page.waitForTimeout(5000);
})

