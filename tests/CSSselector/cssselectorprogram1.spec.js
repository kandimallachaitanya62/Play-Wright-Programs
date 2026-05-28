import {test,expect} from '@playwright/test'
test("my test case is handiling CSS Selector",async ({page})=>{

  //Case1: tagName[attribute='attributevalue']

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("input[name='txtUserName']").fill("selenium");
    await page.locator("input[type='password']").fill("selenium");
    await page.locator("input[value='Login']").click();
    await page.waitForTimeout(5000);

})