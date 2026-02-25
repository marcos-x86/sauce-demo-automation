import {DataTable, Then, When} from "@cucumber/cucumber";
import {TestContext} from "../utils/test.context";
import {expect} from "@playwright/test";

When('the user enters the following information for checkout', async function (this: TestContext, table: DataTable) {
    const data = table.hashes()[0];
    await this.checkoutPage.enterUserInformation(data.firstname, data.lastname, data.zip);
});

When('the user clicks Continue button on the Checkout page', async function (this: TestContext) {
    await this.checkoutPage.clickContinueButton();
});

When('the user clicks Finish button on the Checkout page', async function (this: TestContext) {
    await this.checkoutPage.clickFinishButton();
});

When('the user clicks Cancel button on the Checkout page', async function (this: TestContext) {
    await this.checkoutPage.clickCancelButton();
});

Then('the following success message appears to confirm Checkout completed', async function (this: TestContext, message: string) {
    let successText = await this.checkoutPage.getSuccessMessageText();
    expect(successText).toContain(message);
});
