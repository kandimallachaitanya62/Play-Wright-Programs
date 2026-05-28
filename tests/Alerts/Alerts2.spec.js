import {test,expect} from '@playwright/test'

test("Handiling alert pop messages",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/Alert Message.html");
    //await page.waitForTimeout(2000);
    page.on('dialog',async (al)=>{
    console.log(al.type());
    //expect(al.type()).toContain("alert");
    await page.waitForTimeout(3000);

    console.log(al.message());
//     expect(al.message()).toContain("Hai All, I am a Alert Popup");

       await al.accept();

   })         
   await page.waitForTimeout(3000);

 await page.locator("//button[text()='Click Here']").click();



})