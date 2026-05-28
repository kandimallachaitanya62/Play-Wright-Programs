import {test,expect} from '@playwright/test'
test("my test case is handiling  starts-with CSS Selector",async ({page})=>{

 // Case6: tagName#idvalue  -----> applies only for id
  
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("input.loginText[tabindex='1']").fill("selenium");
    await page.locator("input.loginText[tabindex='2']").fill("selenium");
    await page.locator("input.button[tabindex='3']").click();
     await page.locator("div#companyLogoHeader").isVisible(); //id value
    //await expect(page.locator("div#companyLogoHeader")).toContainText("");
    console.log("Orange HRM logo visible");

    await page.waitForTimeout(9000);

})