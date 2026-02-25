import {DataTable, Given, Then, When} from '@cucumber/cucumber';
import {TestContext} from '../utils/test.context';
import {expect} from '@playwright/test';

Given('the user navigates to the login page', async function (this: TestContext) {
    await this.loginPage.navigateTo();
});

When('the user logs in with valid credentials', async function (this: TestContext) {
    await this.loginPage.login(this.env.USER, this.env.PASS);
});

When('the user logs in with the following credentials', async function (this: TestContext, table: DataTable) {
    const data = table.hashes()[0];
    let username = data.username;
    let password = data.password;

    await this.loginPage.login(username, password);
});

Then('the inventory page is displayed', async function (this: TestContext) {
    const displayed = await this.productsPage.isDisplayed();
    expect(displayed).toBeTruthy();
});

Then('the following error message is displayed in the login page', async function (this: TestContext, message: string) {
    let errorText = await this.loginPage.getErrorMessage();
    expect(errorText).toContain(message);
});
