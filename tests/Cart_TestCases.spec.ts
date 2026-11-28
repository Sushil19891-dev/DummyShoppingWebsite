import {test} from "../Fixture/BaseFixture"
import { expect } from "@playwright/test"
import * as Data from '../testdata/DummyWebsite_TestData'

test.describe("Checkout Page Test Cases",()=>{

    test.beforeEach("Login to website",async({Pmanager})=>{
   
               await Pmanager.loginpage.navigate(Data.LoginCred.url);
                   await Pmanager.loginpage.performLogin(Data.LoginCred.username,Data.LoginCred.password);
                   const ActualHeader = await Pmanager.loginpage.headerTitle();
                   const ExpectedHeader = Data.LoginCred.HeaderText;
                   expect(ActualHeader).toBe(ExpectedHeader);
       })

       test("Verify whether the shopping cart has same item as added from Products page",async({Pmanager})=>{

        await test.step("Add product in products page and navigate to cart",async()=>{

            await Pmanager.inventorypage.additem(Data.Products.item)
            await Pmanager.inventorypage.goToCartPage();
        })

        await test.step("Verify the shooping cart has same item and Proceed to checkout",async()=>{
           const ActualProduct= await Pmanager.cartpage.itemstatus(Data.Products.item);
           expect(ActualProduct).toEqual(Data.Products.item)
           await Pmanager.cartpage.proceedToCheckout();
        })


       })
})