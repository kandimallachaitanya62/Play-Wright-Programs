import {test,expect} from '@playwright/test'

test("print all elements in the dropdown",async ({page})=>{
    
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);

    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("selenium");
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(5000);
    const F= page.frameLocator("//iframe[@name='rightMenu']"); //iframe
    const DD=(F.locator("//select[@id='loc_code']")); //dropdown
    const dropdowncount=await(DD.locator("//option")).count();//dropdown count
    console.log("The drop down count is:"+dropdowncount);
    await page.waitForTimeout(5000);

      //case:2 to print all elements in the drop down
     const DDvalues = await(DD.locator("//option"));

     for(let i=0;i<dropdowncount;i++){
       const DDvalue=await DDvalues.nth(i).textContent();
   console.log(DDvalue.trim());

     }
    await page.waitForTimeout(5000);







})
