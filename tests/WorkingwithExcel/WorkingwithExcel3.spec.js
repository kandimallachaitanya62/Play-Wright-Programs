import {test,expect} from '@playwright/test'
const xlsxdepend=require("xlsx");

function readmyexcel(filepath,sheetname){
    const workbook = xlsxdepend.readFile(filepath);
    const worksheet = workbook.Sheets[sheetname];
    const exceljson=xlsxdepend.utils.sheet_to_json(worksheet,{header:1});
    return exceljson;
}
test("Reading data from Excelsheets",async({page})=>{

    const exceldata=readmyexcel("C:/javascript_Programs_9PM/TestData/StudentData.XLSX","MyData");
    const excelrows=exceldata.length;
    console.log("the number of rows in a sheet "+excelrows);

    for(let i=0;i<excelrows;i++){
    console.log(exceldata[i][0]);

    }
})
