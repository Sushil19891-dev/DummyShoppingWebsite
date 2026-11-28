import {Page} from '@playwright/test'
import { BasePage } from '../../Commons/BasePage.ts'

export class InventoryLocator extends BasePage{

 constructor (page:Page){
    super(page);
 }


 get inventoryPageTitile(){
    return this.page.locator("//title");
 }
  
 inventoryItem(itemname:string){
  return this.page.locator(".sp-prod").filter({hasText:itemname});
 }

 inventoryAddToCart(itemname:string){
    return this.inventoryItem(itemname).getByRole("button",{name:"Add to cart"})
 }

 get itemAddedMessage(){
    return this.page.locator("#toast");
 }

 get goToCart(){
   return this.page.getByTestId("cart-link");
 }
}