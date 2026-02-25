import {setWorldConstructor} from '@cucumber/cucumber';
import {Browser, chromium, Page} from '@playwright/test';
import {LoginPage} from '../pages/login.page';
import {ProductsPage} from '../pages/products.page';
import {EnvConfig} from '../config/environment.config';
import {CartPage} from "../pages/cart.page";
import {CheckoutPage} from "../pages/checkout.page";

export class TestContext {
    browser!: Browser;
    page!: Page;

    loginPage!: LoginPage;
    productsPage!: ProductsPage;
    cartPage!: CartPage;
    checkoutPage!: CheckoutPage;

    env = EnvConfig;

    async init(): Promise<void> {
        this.browser = await chromium.launch({headless: false});
        const context = await this.browser.newContext();
        this.page = await context.newPage();

        this.loginPage = new LoginPage(this.page);
        this.productsPage = new ProductsPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
    }

    async close(): Promise<void> {
        await this.browser.close();
    }
}

setWorldConstructor(TestContext);
