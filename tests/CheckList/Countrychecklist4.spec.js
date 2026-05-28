import{test,expect} from '@playwright/test'

test("validating Country checklist",async ({page})=>{
 test.setTimeout(100000);
    await page.goto("file:///C:/SeleniumWebElements/Country Name.Htm");
    await page.waitForTimeout(2000);
 const cntrycount= await page.locator("//option").count();
 console.log("the total number of countries :"+cntrycount);
 let c=await page.locator("//option");
   for(let i=0;i<cntrycount;i++){
   await c.nth(i).click();
   await page.keyboard.down('Control');
   }


})