# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login_TestCases.spec.ts >> SQA Dummy Booking Website Practicse Websiite >> Login with valid credentials through ENV @smoke
- Location: tests\Login_TestCases.spec.ts:40:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#login-username')

```

# Test source

```ts
  1  | import { LoginLocator } from "./LoginLocator";
  2  | import { Page } from '@playwright/test';
  3  | 
  4  | export class LoginPage extends LoginLocator {
  5  | 
  6  |     constructor(page: Page) {
  7  |         super(page);
  8  |     }
  9  | 
  10 |     async navigate(url:string){
  11 |         await this.page.goto(url);
  12 |     }
  13 | 
  14 |     async performLogin(username: string, password: string) {
> 15 |         await this.userNameFiled.fill(username);
     |                                  ^ Error: locator.fill: Target page, context or browser has been closed
  16 |         await this.passwordField.fill(password);
  17 |         await this.loginButton.click();
  18 |     }
  19 | 
  20 |     async headerTitle(){
  21 |         return await this.HeaderLocator.innerText()
  22 |     }
  23 | }
```