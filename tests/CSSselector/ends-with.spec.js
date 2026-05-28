import {test,expect} from '@playwright/test'
test("my test case is handiling  starts-with CSS Selector",async ({page})=>{

  //Case4: tagName[attribute$='attributeanyvalue']-->ends with

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("input[name$='ame']").fill("selenium");
    await page.locator("input[type$='ord']").fill("selenium");
    await page.locator("input[name$='mit']").click();
    await page.waitForTimeout(5000);

})