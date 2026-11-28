import { BasePage } from "../../Commons/BasePage.ts"
import { Page } from "@playwright/test"

export class LoginLocator extends BasePage{
 
    constructor(page:Page){
        super(page);
    }

    get userNameFiled(){
        return this.page.locator("#login-username")
    }

    get passwordField(){
        return this.page.locator("#login-password")
    }
    get loginButton(){
        return this.page.getByRole("button", {name: "Log in"})
    }

    get HeaderLocator(){
        return this.page.locator(".entry-title").nth(0);
    }
}