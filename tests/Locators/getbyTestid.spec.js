import {test,expect} from '@playwright/test'
test("Handiling getbytestid locator",async({page})=>{

    await page.goto("file:///C:/Playwrightwebelements/ByTestID.html");
    await page.waitForTimeout(2000);
    await page.getByTestId("username-input").fill("chaitu");
    await page.waitForTimeout(2000);
    await page.getByTestId("login-button").click();
    await page.waitForTimeout(2000);




})