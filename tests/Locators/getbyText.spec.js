import {test,expect} from '@playwright/test'
test("handiling getbyText locator",async ({page})=>{
     
await page.goto("file:///C:/Playwrightwebelements/ByTextFile.html");
await page.waitForTimeout(2000);
// await page.getByText("MyGoogle").click();
// await page.waitForTimeout(3000);

await page.getByText("Go to TheMask").click();
await page.waitForTimeout(3000);


})