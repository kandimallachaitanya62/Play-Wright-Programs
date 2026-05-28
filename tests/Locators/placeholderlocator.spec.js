import {test,expect} from '@playwright/test'
test("Handiling placeholder locator",async ({page})=>{

    await page.goto("file:///C:/Playwrightwebelements/PlaceHolderPro.html");
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Username").fill("chaitu");
    await page.getByPlaceholder("Password").fill("chaitu@123");
    await page.getByPlaceholder("Email address").fill("kandimalla12@gmail.com");
    await page.getByPlaceholder("Enter your comments").fill("verygood");
    await page.waitForTimeout(5000);


    


     
})