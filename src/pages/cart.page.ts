import {Locator, Page} from "@playwright/test";
import {EnvConfig} from "../config/environment.config";

export class CartPage {
    private page: Page;
    private checkoutButton: Locator;
    private titleText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('#checkout');
        this.titleText = page.locator('.title');
    }

    async navigateTo(): Promise<void> {
        await this.page.goto(EnvConfig.BASE_URL + '/cart.html');
    }

    async clickCheckoutButton(): Promise<void> {
        await this.checkoutButton.click();
    }

    async isDisplayed(): Promise<boolean> {
        return await this.checkoutButton.isVisible() && await this.titleText.isVisible();
    }
}
