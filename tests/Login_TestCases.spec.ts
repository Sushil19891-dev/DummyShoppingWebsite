import {test} from '../Fixture/BaseFixture'
import { expect } from '@playwright/test'
import * as Data from '../testdata/DummyWebsite_TestData.ts'
import jsondata from '../testdata/DummyWebsite_TestData.json' with {type:'json'}


test.describe("SQA Dummy Booking Website Practicse Websiite",()=>{


test("Login with valid credintias",async({Pmanager})=>{
        await Pmanager.loginpage.navigate(Data.LoginCred.url);
        await Pmanager.loginpage.performLogin(Data.LoginCred.username,Data.LoginCred.password);
        const ActualHeader = await Pmanager.loginpage.headerTitle();
        const ExpectedHeader = Data.LoginCred.HeaderText;
        expect(ActualHeader).toBe(ExpectedHeader);

    })


    test("Login with valid crdentials through excel",async({Pmanager})=>{
        const exceldata = Pmanager.utils.readExcelData('E:\\DummyShoppingWebSite\\testdata\\TestData.xlsx','LoginData');
        await Pmanager.loginpage.navigate(Data.LoginCred.url);
        await Pmanager.loginpage.performLogin(String(exceldata[0].username),String(exceldata[0].password));
        const ActualHeader = await Pmanager.loginpage.headerTitle();
        const ExpectedHeader = Data.LoginCred.HeaderText;
        expect(ActualHeader).toBe(ExpectedHeader);


    })

    test("Login with valid credentials through JSON",async({Pmanager})=>{
        await Pmanager.loginpage.navigate(jsondata.LoginCred.url);
        await Pmanager.loginpage.performLogin(jsondata.LoginCred.username,jsondata.LoginCred.password);
        const ActualHeader = await Pmanager.loginpage.headerTitle();
        const ExpectedHeader = jsondata.LoginCred.HeaderText;
        expect(ActualHeader).toBe(ExpectedHeader);
        console.log(jsondata.LoginCred.password);
    })

    test("Login with valid credentials through ENV",async({Pmanager})=>{
        await Pmanager.loginpage.navigate(process.env.BASE_URL!);
        await Pmanager.loginpage.performLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
        const ActualHeader = await Pmanager.loginpage.headerTitle();
        const ExpectedHeader = Data.LoginCred.HeaderText;
        expect(ActualHeader).toBe(ExpectedHeader);
    })

});