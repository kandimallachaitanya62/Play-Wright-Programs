import{test,expect} from '@playwright/test'
test("Dupliacte getbyText in locators",async ({page})=>{

    await page.goto("file:///C:/Playwrightwebelements/ByTextFileDuplicate.html");
    await page.waitForTimeout(2000);
   // await page.getByText("Login").click();
    //await page.getByRole("button",{name :"Login1"}).click();
    // await page.getByRole("button", { name: "Login" }).first().click();
    // await page.waitForTimeout(2000);
   await page.getByRole("button", { name: "Login" }).nth(1).click();
  //await page.getByRole("button",{name :" Login2"}).click();
   await page.waitForTimeout(2000);



})