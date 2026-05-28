import {test,expect} from '@playwright/test'
test("handiling getbylabel locator",async ({page})=>{

    await page.goto("file:///C:/Playwrightwebelements/ByLabel.html");
    await page.waitForTimeout(2000);
    await page.getByLabel("Username").fill("chaitu");
    await page.waitForTimeout(2000);


})