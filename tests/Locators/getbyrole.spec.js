import {test,expect} from '@playwright/test'

test("handiling getbyrole locator",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForTimeout(2000);

    await page.getByPlaceholder("Username").fill("Admin");
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole("button",{name :" Login "}).click();
    await page.waitForTimeout(2000);





})