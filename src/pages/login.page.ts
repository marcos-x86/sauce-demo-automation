import {Locator, Page} from '@playwright/test';
import {EnvConfig} from "../config/environment.config";

export class LoginPage {
    private page: Page;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginBtn: Locator;
    private errorMessageText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginBtn = page.locator('#login-button');
        this.errorMessageText = page.locator('h3[data-test="error"]');
    }

    async navigateTo(): Promise<void> {
        await this.page.goto(EnvConfig.BASE_URL);
    }

    async login(user: string, pass: string): Promise<void> {
        await this.usernameInput.fill(user);
        await this.passwordInput.fill(pass);
        await this.loginBtn.click();
    }

    async getErrorMessage(): Promise<string> {
        return await this.errorMessageText.innerText();
    }
}
