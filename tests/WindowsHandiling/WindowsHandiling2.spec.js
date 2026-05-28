import {test,expect} from '@playwright/test'

test("checking titles of the page",async ({browser})=>{

    const context = await browser.newContext();
    const parentpage= await context.newPage();

    await parentpage.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await parentpage.waitForTimeout(2000);
    console.log("Main Page Title: " + await parentpage.title());
await parentpage.locator("//a[text()='Free Access to InterviewQues/ResumeAssistance/Material']").hover();
const[childpage]=await Promise.all(
        [
        context.waitForEvent("page"),
        await parentpage.locator("//a[text()='Free Access to InterviewQues/ResumeAssistance/Material']").click()

        ]

    )

          await childpage.waitForTimeout(6000);
          console.log("the child title is :"+await childpage.title());








})