import {test,expect} from '@playwright/test'
test("my test case is handiling  starts-with CSS Selector",async ({page})=>{

  //Case5: tagName.classvalue  ---> applies only for class
  
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("input.loginText[tabindex='1']").fill("selenium");
    await page.locator("input.loginText[tabindex='2']").fill("selenium");
    await page.locator("input.button[tabindex='3']").click();
    await page.waitForTimeout(9000);

})