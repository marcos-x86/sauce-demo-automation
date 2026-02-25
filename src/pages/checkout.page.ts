import {Locator, Page} from "@playwright/test";
import {EnvConfig} from "../config/environment.config";

export class CheckoutPage {
    private page: Page;
    private continueButton: Locator;
    private finishButton: Locator;
    private cancelButton: Locator;
    private firstnameInput: Locator;
    private lastnameInput: Locator;
    private zipInput: Locator;
    private successMessageText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.cancelButton = page.locator('#cancel');
        this.firstnameInput = page.locator('#first-name');
        this.lastnameInput = page.locator('#last-name');
        this.zipInput = page.locator('#postal-code');
        this.successMessageText = page.locator('h2[data-test="complete-header"]');
    }

    async navigateTo(): Promise<void> {
        await this.page.goto(EnvConfig.BASE_URL + '/cart.html');
    }

    async clickContinueButton(): Promise<void> {
        await this.continueButton.click();
    }

    async clickFinishButton(): Promise<void> {
        await this.finishButton.click();
    }

    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click();
    }

    async getSuccessMessageText(): Promise<string> {
        return await this.successMessageText.innerText();
    }

    async enterUserInformation(firstname: string, lastname: string, zip: string): Promise<void> {
        await this.firstnameInput.fill(firstname);
        await this.lastnameInput.fill(lastname);
        await this.zipInput.fill(zip);
    }
}
