import {test,expect} from '@playwright/test'
test("my test case is handiling  following-sibling xpath",async ({page})=>{

  //Case: //tagName[(@attribute='attributevalue')//following-sibling::input[1]]


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//table[@cellpadding='3']//following-sibling::input").fill("selenium");
    await page.locator("//table[@cellpadding='3']//following-sibling::input//following::input[1]").fill("selenium");
    await page.locator("//table[@cellpadding='3']//following-sibling::input//following::input[2]").click();
    await page.waitForTimeout(5000);
})

