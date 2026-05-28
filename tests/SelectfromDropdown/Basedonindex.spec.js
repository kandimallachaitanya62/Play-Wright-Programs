import{test,expect} from '@playwright/test'
test("select the option  in the drop down based on index ",async({page})=>{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@name='txtPassword']").fill("selenium");
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(2000);
  const F= page.frameLocator("//iframe[@name='rightMenu']");
   const DD= F.locator("//select[@name='loc_code']");
      await page.waitForTimeout(2000);

   await DD.selectOption({index:1});
    
   await page.waitForTimeout(9000);

})