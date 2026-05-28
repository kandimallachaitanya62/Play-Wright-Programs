import{except,test} from  '@playwright/test'

test("my first testcase", async ({page}) =>{

    console.log("this is my first testcase");

    await page.waitForTimeout(2000);

})


test.skip("my second testcase", async ({page}) =>{

    console.log("this is my second testcase");

    await page.waitForTimeout(2000);

})

test.only("my third testcase", async ({page}) =>{

    console.log("this is my third testcase");

    await page.waitForTimeout(2000);

})
test.only("my fourth testcase", async ({page}) =>{

    console.log("this is my fourth testcase");

    await page.waitForTimeout(2000);

})