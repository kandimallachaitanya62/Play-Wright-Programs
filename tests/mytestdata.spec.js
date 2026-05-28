import { test, expect } from '@playwright/test';

test("my first statement", async ({ page }) => {
  expect(true).toBeTruthy(); //assertions
  console.log("my first statement becomes true");
  await page.waitForTimeout(2000);
});

test("my second statement", async ({ page }) => {
    expect(false).toBeFalsy();
  //expect(false).toBeTruthy();
  console.log("my second statement becomes false");
  await page.waitForTimeout(2000);
});
test("my third application testcase", async ({ page }) => {
  await page.goto("https://www.facebook.com/"); 
 let mytitle = await page.title();   //title of the page 
 console.log("my facebook page title is"+mytitle);
    expect(mytitle).toBe("Facebook"); //assertions excepted results
     console.log("the facebook home page validated");
expect(mytitle).toContain("ok");  //substring of the title 
 let myurl = await page.url();   //to know the application url
 console.log("my application url is"+myurl);
  await page.waitForTimeout(2000);
});