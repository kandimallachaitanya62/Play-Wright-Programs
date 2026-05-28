import {test,expect} from '@playwright/test'
test("my test case is handiling  starts-with CSS Selector",async ({page})=>{

  //Case3: tagName[attribute*='attributeanyvalue']



    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("input[name*='rN']").fill("selenium");
    await page.locator("input[type*='ass']").fill("selenium");
    await page.locator("input[value*='in']").click();
    await page.waitForTimeout(5000);

})