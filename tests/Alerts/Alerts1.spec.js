import { test, expect } from '@playwright/test';

test("Handling the alerts", async ({ page }) => {

   await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");


    page.on('dialog', async (alert) => {
     console.log(alert.type());
     console.log(alert.message());
     await alert.accept();
     
   await page.waitForTimeout(3000);

        
    })

     await page.locator("//input[@name='txtUserName']").fill("selenium");
     await page.locator("//input[@name='Submit']").click();
      await page.waitForTimeout(2000);


});