import {test,expect} from '@playwright/test'

test("check all check boxes on the page",async ({page})=>{
   test.setTimeout(100000);
    await page.goto("file:///C:/SeleniumWebElements/Country Check box.html");
    //await page.waitForTimeout(1000);
    
  let c= await page.locator("//input").count();
  console.log("The check boxes count is :"+c);
  //await page.locator("//input[@type='checkbox']").check();
  
  for(let i=0;i<c;i++){
     await page.locator("//input").nth(i).check();
    await page.waitForTimeout(1000);

  }


})