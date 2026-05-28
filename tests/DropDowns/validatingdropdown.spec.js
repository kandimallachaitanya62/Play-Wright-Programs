import {test,expect} from '@playwright/test'

test("validating the dropdowns",async ({page})=>{
    
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);

    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("selenium");
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(5000);
    let F= page.frameLocator("//iframe[@name='rightMenu']"); //iframe
    await expect(F.locator("//select[@id='loc_code']")).toBeVisible(); //dropdown
    console.log("Identified the drop down");





})
