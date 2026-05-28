import{test,expect} from '@playwright/test'

test("validating Country checklist",async ({page})=>{

    await page.goto("file:///C:/SeleniumWebElements/Country Name.Htm");
    await page.waitForTimeout(2000);
 const cntrycount= await page.locator("//option").count();
 console.log("the total number of countries :"+cntrycount);
 //await page.locator("//option[2]").click();
 let c=await page.locator("//option");
   await c.nth(1).click();
   await page.waitForTimeout(3000);
   await page.keyboard.down('Control');
      await c.nth(6).click();

    await c.nth(10).click();
   await page.waitForTimeout(3000);






})