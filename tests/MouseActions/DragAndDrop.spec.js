import {test,expect} from '@playwright/test'


test("validating Drag and Drop mouse action",async({page})=>{
    await page.goto("file:///C:/SeleniumWebElements/Drag and Drop.html");

    await page.waitForTimeout(2000);
    await page.dragAndDrop("//img[@id='drag1']","//div[@id='draghere']");
    await page.waitForTimeout(7000);


})