import {test,expect} from '@playwright/test'
test("my test case is handiling  preceding xpath",async ({page})=>{

  //Case: //tagName[(@attribute='attributevalue')//preceding::input[1]]


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[@tabindex='2']//preceding::input[1]").fill("selenium");
    await page.locator("//input[@tabindex='1']//following::input[1]").fill("selenium");
    await page.locator("//input[@tabindex='1']//following::input[2]").click();
    await page.waitForTimeout(5000);
})

