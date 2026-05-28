import {test,expect} from '@playwright/test'
test("checking the hyperlinks",async ({page})=>{
 await page.goto("file:///C:/SeleniumWebElements/Hyper links.html");
 await page.waitForTimeout(3000);
 await page.locator("//a[text()='T & J']").click();
  await page.waitForTimeout(3000);

})