import { Page } from '@playwright/test';
import {BasePage} from '../../Commons/BasePage';

export class CheckoutPageLocator extends BasePage{

    constructor(page:Page){
        super(page)
    }

    get contDeliveryLoc(){
        return this.page.getByRole("button",{name:"Continue to delivery"})
    }

    get contPaymentLoc(){
        return this.page.getByRole("button",{name:"Continue to payment"})
    }

    get selectUpiLoc(){
        return this.page.getByTestId("pay-upi")
    }

    get enterUpiLoc(){
        return this.page.getByPlaceholder("success@upi")
    }

    get reviewOrderLoc(){
        return this.page.getByRole("button",{name:"Review order"})
    }

    get placeOrderLoc(){
        return this.page.locator("#place-order")
    }


    get acceptTermsCheckbox(){
        return this.page.locator("#agree")
    }


    get placingOrderLoadingLoc(){
        return this.page.locator("//div[text()='Placing your order…']")
    }


} 