import {test,expect} from '@playwright/test'

test("validating the Titles of the page",async ({page})=>{
    
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);

    //home page title
    await expect(page).toHaveTitle("OrangeHRM - New Level of HR Management");
    console.log("The home page title is validated successfully")
    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("selenium");
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(5000);
    //after login title
    await expect(page).toHaveTitle("OrangeHRM");
    console.log("After login the title of the page is validated successfully");
    await page.waitForTimeout(5000);



})