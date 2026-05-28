import{test,expect} from '@playwright/test'

test("Windows Handiling",async({browser})=>{
    const cntext=await browser.newContext(); //creating a new browser context
    const parentpage= await cntext.newPage(); //created a parent page
    await parentpage.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await parentpage.waitForTimeout(2000);
    await parentpage.locator("//input[@name='txtUserName']").fill("selenium");
    await parentpage.locator("//input[@name='txtPassword']").fill("selenium");
    await parentpage.locator("//input[@name='Submit']").click();
    await parentpage.waitForTimeout(2000);
    console.log("The main page Login"+await parentpage.title());
    await parentpage.waitForTimeout(3000);


    await parentpage.locator("//span[text()='Help']").hover();
    await parentpage.waitForTimeout(3000);
    const[childpage]=await Promise.all(
     [
       cntext.waitForEvent("page"),
     await parentpage.locator("//span[text()='Support']").click(),//navigate to child page

      ]
    )
       console.log("the child title is :"+await childpage.title());
        await childpage.waitForTimeout(5000);
       await parentpage.bringToFront();
       await parentpage.waitForTimeout(5000);
     await childpage.bringToFront();
    await childpage.waitForTimeout(1000);
    await childpage.close();
   await parentpage.waitForTimeout(1000);
   await parentpage.close();










})