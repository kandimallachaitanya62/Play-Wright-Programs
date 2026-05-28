import {test,expect} from '@playwright/test'

test("Handiling alert pop messages",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/AlertsOkCancel.html");
    //await page.waitForTimeout(2000);
    page.on('dialog',async (al)=>{
    console.log(al.type());
    // expect(al.type()).toContain("confirm");
     await page.waitForTimeout(3000);

    // console.log(al.message());
    //  //await al.accept();
    //  await al.dismiss();

    })
         await page.waitForTimeout(2000);

 await page.locator("//button[text()='Click Here']").click();
          await page.waitForTimeout(9000);




})