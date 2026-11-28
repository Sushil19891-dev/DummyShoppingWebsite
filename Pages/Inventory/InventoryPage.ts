import { InventoryLocator } from "../Inventory/InventoryLocator.ts";
import {Page} from '@playwright/test'

export class InventoryPage extends InventoryLocator{

    constructor(page:Page){
        super(page)
    }

   async additem(itemname:string){
       await this.inventoryAddToCart(itemname).click()
    }

     async itemMessage(){
          return await this.itemAddedMessage.innerText();
    }

    async goToCartPage(){
        await this.goToCart.click()
    }



}