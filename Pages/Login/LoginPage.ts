import { LoginLocator } from "./LoginLocator";
import { Page } from '@playwright/test';

export class LoginPage extends LoginLocator {

    constructor(page: Page) {
        super(page);
    }

    async navigate(url:string){
        await this.page.goto(url);
    }

    async performLogin(username: string, password: string) {
        await this.userNameFiled.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }

    async headerTitle(){
        return await this.HeaderLocator.innerText()
    }
}