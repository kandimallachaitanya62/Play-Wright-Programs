import {test,expect} from '@playwright/test'

test("checking the Titles of the page",async ({page})=>{
    
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);

    //home page title
    let htitle= await page.title();
    console.log("The home page title is :"+htitle);
    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@type='password']").fill("selenium");
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(5000);
    //after login title
    let atitle=await page.title();
    console.log("validiating after page title :"+atitle);
    await page.waitForTimeout(5000);



})