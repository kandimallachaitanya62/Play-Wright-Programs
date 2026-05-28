
import{test,expect} from  '@playwright/test'
test('open the browser', async ({page}) => {


    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(3000);
    
})
