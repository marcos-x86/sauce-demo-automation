import {Locator, Page} from "@playwright/test";
import {EnvConfig} from "../config/environment.config";

export class ProductsPage {
    private page: Page;
    private titleText: Locator;
    private headerText: Locator;
    private cartIconButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.titleText = page.locator('span[data-test="title"]');
        this.headerText = page.locator('.header_label');
        this.cartIconButton = page.locator('.shopping_cart_link');
    }

    async navigateTo(): Promise<void> {
        await this.page.goto(EnvConfig.BASE_URL + '/inventory.html');
    }

    async clickCartIconButton(): Promise<void> {
        await this.cartIconButton.click();
    }

    async addProduct(product: string): Promise<void> {
        const item = this.page.locator('.inventory_item', {
            has: this.page.locator('.inventory_item_name', { hasText: product })
        });

        await item.locator('button').click();
    }

    async isDisplayed(): Promise<boolean> {
        return await this.titleText.isVisible() && await this.headerText.isVisible();
    }
}
