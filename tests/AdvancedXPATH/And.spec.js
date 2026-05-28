import {test,expect} from '@playwright/test'
test("my test case is handiling  logical AND xpath",async ({page})=>{

  //Case: //tagName[(@attribute='attributevalue'and @attribute='attributevalue']


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[@class='loginText'and @tabindex='1']").fill("selenium");
    await page.locator("//input[@class='loginText'and @tabindex='2']").fill("selenium");
    await page.locator("//input[@class='button'and @tabindex='3']").click();
    await page.waitForTimeout(5000);
})

