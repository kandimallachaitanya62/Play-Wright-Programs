import{ except,expect,test} from  '@playwright/test'

test("my first testcase", async ({page}) =>{

    await page.goto("https://the-internet.herokuapp.com/login");
    await page.waitForTimeout(2000);
    await page.getByLabel("Username").fill("tomsmith");
    await page.waitForTimeout(2000);
    await page.getByLabel("Password").fill("SuperSecretPassword!");
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name : 'Login'}).click();
    await page.waitForTimeout(2000);
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");
    console.log("login successfull");
    await page.getByRole('link',{name : 'Logout'}).click();
    await page.waitForTimeout(2000);
    await expect(page.locator("#flash")).toContainText("You logged out of the secure area!");
    console.log("logout successfully");

    


})



    




