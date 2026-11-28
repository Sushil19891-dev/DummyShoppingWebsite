import {CartPageLocator} from "../Cart/CartPageLocator";
import {Page} from "@playwright/test";


export class CartPage extends CartPageLocator{
    constructor(page:Page){
        super(page)
    }

    async itemstatus(itemname:string){
       return  await this.ProductName(itemname).innerText();
    }

    async proceedToCheckout(){
        await this.checkoutLocator.click();
    }

    

}
