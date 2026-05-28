import {test,expect} from '@playwright/test'

test("select all elements in the dropdown one by one in the dropdown",async ({page})=>{
    await page.setDefaultTimeout(300000);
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
     const DDvalues = await(DD.locator("//option"));


    for (let i = 1; i < dropdowncount; i++) {

        await DD.selectOption({ index: 1 }); // select first option
        await page.waitForTimeout(1000);

        await DD.selectOption({ index: i }); // select next option
        await page.waitForTimeout(1000);

     }
     




})


