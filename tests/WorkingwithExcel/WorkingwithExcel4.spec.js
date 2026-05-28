import {test,expect} from '@playwright/test'
const xlsxdepend=require("xlsx");

function readmyexcel(filepath,sheetname){
    const workbook = xlsxdepend.readFile(filepath);
    const worksheet = workbook.Sheets[sheetname];
    const exceljson=xlsxdepend.utils.sheet_to_json(worksheet,{header:1});
    return exceljson;
}
test("Reading data used in the application ",async({page})=>{

    const exceldata=readmyexcel("C:/javascript_Programs_9PM/TestData/StudentData.XLSX","MyLogin");
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.locator("//input[@name='txtUserName']").fill(exceldata[1][0]);
    await page.locator("//input[@name='txtPassword']").fill(exceldata[1][1]);
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(5000);

    
})
