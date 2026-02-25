import {Then, When} from "@cucumber/cucumber";
import {TestContext} from "../utils/test.context";
import {expect} from "@playwright/test";

When('the user clicks Checkout button on Your Cart page', async function (this: TestContext) {
    await this.cartPage.clickCheckoutButton();
});

Then('the Cart page is displayed', async function (this: TestContext) {
    const displayed = await this.cartPage.isDisplayed();
    expect(displayed).toBeTruthy();
});
