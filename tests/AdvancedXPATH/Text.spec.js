import {test,expect} from '@playwright/test'
test("my test case is handiling text xpath",async ({page})=>{

  //Case2: //tagName[text()='<textname>']


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    
    await page.locator("//a[text()='OrangeHRM']").click();
    await page.waitForTimeout(9000);
})

