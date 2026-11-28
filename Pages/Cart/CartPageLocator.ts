import { BasePage } from "../../Commons/BasePage";
import type { Page } from "@playwright/test";

export class CartPageLocator extends BasePage{

    constructor(page:Page){
        super(page);
    }

    getProductNameLocator(itemname:string){
      return this.page.locator(".sp-card").filter({hasText:itemname})
    }

   ProductName(itemname:string){
     return this.getProductNameLocator(itemname).locator("h4")
   }

   get checkoutLocator(){
    return this.page.getByRole("button",{name:"Proceed to checkout"});
   }

}