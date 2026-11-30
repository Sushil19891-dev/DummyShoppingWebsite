import {test} from "../Fixture/BaseFixture";
import  * as Data from '../testdata/DummyWebsite_TestData'
import { expect } from "@playwright/test";

test.describe("Checkout Test Case Suite",async()=>{

        test.beforeEach("Login to website",async({Pmanager})=>{
       
                      await Pmanager.loginpage.navigate(process.env.BASE_URL!);
                            await Pmanager.loginpage.performLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
                            const ActualHeader = await Pmanager.loginpage.headerTitle();
                            const ExpectedHeader = Data.LoginCred.HeaderText;
                            expect(ActualHeader).toBe(ExpectedHeader);
        })

        test("Enter the checkout details",async({Pmanager})=>{

            await test.step("Add product in products page and navigate to cart",async()=>{
           
                       await Pmanager.inventorypage.additem(Data.Products.item)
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
           
        })
})