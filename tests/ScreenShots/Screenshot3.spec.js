import {test,expect} from '@playwright/test'

test("Capturing Screenshots",async({page})=>{
  const t=Date.now();


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForTimeout(2000);
    //Screenshot1
    await page.screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/Homepage"+t  +".jpeg"});

    await page.locator("//input[@name='txtUserName']").fill("selenium");
    await page.locator("//input[@name='txtPassword']").fill("selenium");
    //screenshot2
  await page.screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/UserPassword"+t+".jpeg"});
    await page.locator("//input[@name='Submit']").screenshot({path:"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/LoginButton"+t+".jpeg"});
        await page.locator("//table[@cellpadding='3']").screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/LoginBlock"+t  +".jpeg"});

    await page.locator("//input[@name='Submit']").click();

    await page.waitForTimeout(2000);
    //screenshot3:
    await page.screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/Loginpage"+t+".jpeg"});

    await page.locator("li#pim").hover();
    await page.waitForTimeout(2000);
    await page.locator("//span[text()='Add Employee']").click();
    await page.waitForTimeout(3000);
    //screenshot 3
    await page.screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/EmployeeDetails"+t+".jpeg"});

    let F=await page.frameLocator("iframe#rightMenu");
    await F.locator("input#txtEmployeeId").fill("9876")
    await F.locator("input#txtEmpLastName").fill("Kandimalla");
    await F.locator("input#txtEmpFirstName").fill("Chaitanya");
    await F.locator("input#txtEmpMiddleName").fill("Lakshmi");
    await F.locator("input#txtEmpNickName").fill("DeepuChaitu");
    await F.locator("input#txtEmpNickName").screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/nickname"+t+".jpeg"})
    await page.waitForTimeout(3000);

    //await F.locator("input#photofile").setInputFiles("C:/Users/india/Desktop/photo.jpg");
    await F.locator("input#photofile").setInputFiles("C:/Users/india/Pictures/Screenshots/Screenshot (44).png");
 //screenshot4
     await page.screenshot({path :"C:/javascript_Programs_9PM/PlayWrightPrograms/MyEvidences/uploadingalldata"+t+".jpeg"});

    await page.waitForTimeout(5000);









    

})