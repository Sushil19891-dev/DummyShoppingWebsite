import {OrderLocator} from "./OrderLocator";
import { Page } from "@playwright/test";

export class OrderPage extends OrderLocator{

    constructor(page:Page){
        super(page)
    }

    async getOrderSuccessMsg(){
        return await this.OrderSuccessMsgLoc.innerText();
    }
    async getOrderProductName(){
        return await this.OrderproductNameLoc.innerText();
    }
}