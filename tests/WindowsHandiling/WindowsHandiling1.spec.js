import {test,expect} from '@playwright/test'

test("checking titles of the page",async ({page})=>{

    // await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    // await page.waitForTimeout(2000);
    // await page.locator("//input[@name='txtUserName']").fill("selenium");
    // await page.locator("//input[@name='txtPassword']").fill("selenium");
    // await page.locator("//input[@name='Submit']").click();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.waitForTimeout(2000);
    let MpageTitle=await page.title();
    console.log("Main Page Title: " + await page.title());

    await page.waitForTimeout(2000);

   await page.locator("//a[text()='Free Access to InterviewQues/ResumeAssistance/Material']").click();
    let ApageTitle=await page.title();
   console.log("After Clicking Title: " + await page.title());
    await page.waitForTimeout(2000);








})