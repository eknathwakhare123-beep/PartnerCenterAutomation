
import { Page } from '@playwright/test';
export class LoginPage{
    constructor(private page: Page){}
    async login(username: string, password: string){
        await this.page.locator('//input[@id="input-3"]').fill(username);
        await this.page.locator('//input[@id="input-5"]').fill(password);
        await this.page.locator('//button[@class="slds-button"]').click();
    }
}
