import {test,expect} from '@playwright/test'
import myjson from 'fs'
test("Reading the application data from json",async ({page})=>{
     
    const jdata=JSON.parse(myjson.readFileSync("./MyjsonData/EmployeeData.json"));

     //console.log(jdata.name);
     console.log(jdata);


})