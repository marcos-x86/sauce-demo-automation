import {When} from "@cucumber/cucumber";
import {TestContext} from "../utils/test.context";

When('the user adds {string} product to the cart', async function (this: TestContext, product: string) {
    await this.productsPage.addProduct(product);
});

When('the user clicks Cart button on Product page', async function (this: TestContext) {
    await this.productsPage.clickCartIconButton();
});
