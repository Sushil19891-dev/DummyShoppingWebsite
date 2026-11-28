import{Page} from '@playwright/test';

import {LoginPage} from "../Pages/Login/LoginPage";
import { ExcelUtils } from '../utils/ExcelUtils';
import { InventoryPage } from '../Pages/Inventory/InventoryPage';
import {CartPage} from "../Pages/Cart/CartPage"
import { CheckoutPage } from '../Pages/Checkout/CheckoutPage';
import { OrderPage } from '../Pages/Order/OrderPage';

export class PageManager {
 readonly loginpage;
 readonly utils;
 readonly inventorypage;
 readonly cartpage;
 readonly checkoutpage;
 readonly orderpage;
    constructor(page:Page){

        this.loginpage= new LoginPage(page);
        this.utils= new ExcelUtils();
        this.inventorypage = new InventoryPage(page);
        this.cartpage = new CartPage(page);
        this.checkoutpage = new CheckoutPage(page);
        this.orderpage = new OrderPage(page);
    }
}