import {test,expect} from '@playwright/test'
test("navigating the frames on the page",async ({page})=>{
    await page.goto("file:///C:/SeleniumWebElements/Frames.html");
    await page.waitForTimeout(3000);
   // await page.locator("//frameset");
   const F= await page.frameLocator("//frame[3]");
   //console.log("frame is visible :"+F);
   //await page.waitForTimeout(3000);

   await F.locator("//a[text()='The Rock Says']").click();
   await page.waitForTimeout(3000);


})