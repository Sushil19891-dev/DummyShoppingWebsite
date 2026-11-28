import { BasePage } from "../../Commons/BasePage";
import { Page } from "@playwright/test";

export class OrderLocator extends BasePage{

    constructor(page:Page){
        super(page)
    }

    get OrderSuccessMsgLoc(){
        return this.page.getByTestId("confirm-title");
    }

    get OrderproductNameLoc(){
        return this.page.locator(".sp-tbl tr td").nth(0);
    }


}



