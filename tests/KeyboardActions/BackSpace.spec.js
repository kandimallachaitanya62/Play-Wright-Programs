import{test,expect} from '@playwright/test'

test("Validating backspace keyboard actions",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='twotabsearchtextbox']").fill("samsung s26");
    await page.waitForTimeout(1000);
     await page.keyboard.press('Backspace');
    
    await page.waitForTimeout(1000);

    await page.keyboard.press('Backspace')
    await page.waitForTimeout(1000);

    await page.keyboard.press('Backspace');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+X');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Delete');
    await page.waitForTimeout(5000);

    

})