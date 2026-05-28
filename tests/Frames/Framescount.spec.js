import {test,expect} from '@playwright/test'
test("counting the number of frames on the page",async ({page})=>{
    await page.goto("file:///C:/SeleniumWebElements/Frames.html");
    await page.waitForTimeout(3000);
   let framecount= await page.locator("//frame").count();
   console.log("the total number of frames in the page:"+framecount);
//    const F= await page.frameLocator("//frame[3]");
//    console.log("frame is visible :"+F);
//    await page.waitForTimeout(3000);

//    await F.locator("//a[text()='The Rock Says']").click();
   await page.waitForTimeout(3000);


})