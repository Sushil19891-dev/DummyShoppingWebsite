import {test} from '../Fixture/BaseFixture.ts'
import * as Data from '../testdata/DummyWebsite_TestData.ts'
import { expect } from '@playwright/test'

test.describe ('Inventory Page Test Cases',async()=>{

    test.beforeEach("Login to website",async({Pmanager})=>{

            await Pmanager.loginpage.navigate(process.env.BASE_URL!);
                  await Pmanager.loginpage.performLogin(process.env.USERNAME!,process.env.PASSWORD!);
                  const ActualHeader = await Pmanager.loginpage.headerTitle();
                  const ExpectedHeader = Data.LoginCred.HeaderText;
                  expect(ActualHeader).toBe(ExpectedHeader);
    })

    test("Add item to cart and verify the message", { tag: '@Smoke' }, async({Pmanager})=>{

        await Pmanager.inventorypage.additem(Data.Products.item)
        const actualProductName = await Pmanager.inventorypage.itemMessage();
        expect(actualProductName).toContain(Data.Products.item)
        await Pmanager.inventorypage.goToCartPage();
})


})