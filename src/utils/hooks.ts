import {After, Before} from '@cucumber/cucumber';
import {TestContext} from "./test.context";

Before(async function (this: TestContext) {
    await this.init();
});

After(async function (this: TestContext) {
    await this.close();
});