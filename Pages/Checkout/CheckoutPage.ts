import {CheckoutPageLocator} from  '../Checkout/CheckoutPageLocator';
import { Page } from '@playwright/test';

export class CheckoutPage extends CheckoutPageLocator{

    constructor(page:Page){
        super(page)
    }


    async continueToDelivery(){
        await this.contDeliveryLoc.click()
    }
    async continueToPayment(){
        await this.contPaymentLoc.click()
    }

    async selectandEnterUpi(upiId:string){
        await this.selectUpiLoc.click()
        await this.enterUpiLoc.fill(upiId)
    }

    async reviewOrder(){
        await this.reviewOrderLoc.click()
    }
    async placeOrder(){
        await this.placeOrderLoc.click()
    }
    
    async checkTermsCheckbox(){
        await this.acceptTermsCheckbox.click();
    }

    

    
}