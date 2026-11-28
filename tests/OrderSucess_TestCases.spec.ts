
import {test} from "../Fixture/BaseFixture";
import {expect} from "@playwright/test";
import * as Data from '../testdata/DummyWebsite_TestData'
import * as allure from "allure-js-commons";

test.beforeEach("Login to website",async({Pmanager})=>{
   
               await Pmanager.loginpage.navigate(Data.LoginCred.url);
                   await Pmanager.loginpage.performLogin(Data.LoginCred.username,Data.LoginCred.password);
                   const ActualHeader = await Pmanager.loginpage.headerTitle();
                   const ExpectedHeader = Data.LoginCred.HeaderText;
                   expect(ActualHeader).toBe(ExpectedHeader);
       })


test("Verify the order success message and product name in order page{tag=@smoke}",async({Pmanager})=>{

         // Organize test in Allure
    // await allure.parentSuite('Dummy Shopping Website');
    // await allure.suite('Order Management');
    // await allure.subSuite('Order Success');

    // await allure.epic('E-Commerce Application');
    // await allure.feature('Order Management');
    // await allure.story('Order Success Validation');
    // await allure.severity('critical');
    // await allure.owner('QA Team');

        await test.step("Add product in products page and navigate to cart",async()=>{ 
            await Pmanager.inventorypage.additem(Data.Products.item)
            const actualProductName = await Pmanager.inventorypage.itemMessage();
            expect(actualProductName).toContain(Data.Products.item)
            await Pmanager.inventorypage.goToCartPage();

        })

        await test.step("Verify the shooping cart has same item and Proceed to checkout",async()=>{
            const ActualProduct= await Pmanager.cartpage.itemstatus(Data.Products.item);
            expect(ActualProduct).toEqual(Data.Products.item)
            await Pmanager.cartpage.proceedToCheckout();
                    })

     await test.step("Enter the checkout details and continue to delivery",async()=>{
            await Pmanager.checkoutpage.continueToDelivery()
            await Pmanager.checkoutpage.continueToPayment();
            await Pmanager.checkoutpage.selectandEnterUpi(Data.Products.upiId)
            await Pmanager.checkoutpage.reviewOrder();
            await Pmanager.checkoutpage.checkTermsCheckbox();
            await Pmanager.checkoutpage.placeOrder();
     })

     await test.step("Verify the order success message and product name in order page",async()=>{
        const ActualOrderSuccessMsg = await Pmanager.orderpage.getOrderSuccessMsg();
        expect(ActualOrderSuccessMsg).toEqual(Data.OrderSuccess.OrderSuccessMsg)
        const ActualOrderProductName = await Pmanager.orderpage.getOrderProductName();
        expect(ActualOrderProductName).toContain(Data.Products.item)
     })

                    
       })