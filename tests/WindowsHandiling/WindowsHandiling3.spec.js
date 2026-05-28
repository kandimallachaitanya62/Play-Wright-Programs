import{test,expect} from '@playwright/test'

test(" Finding the titles of the page using Windows Handiling",async({page})=>{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@name='txtPassword']").fill("selenium");
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(2000);
    console.log("The main page Login"+await page.title());
    await page.waitForTimeout(2000);


    await page.locator("//span[text()='Help']").hover();
    await page.waitForTimeout(1000);
    await page.locator("//span[text()='Support']").click();
    await page.waitForTimeout(1000);

    console.log("After login the page Title is:"+await page.title());
        await page.waitForTimeout(6000);


})