
import { expect, Page } from '@playwright/test';

export class LeadsPage {
     constructor(private page: Page){}

    async createLead(email: string, company: string, lastName: string) 
   
    {
        await this.page.waitForEvent('load');
        //await this.page.evaluate(() => window.maximize());
        //await expect(this.page.locator('//a[@title="Faronics Partner Center"]')).toBeVisible();
        //console.log('Login successful');
        await this.page.waitForLoadState();
        await this.page.locator('//span[text()="Leads"]').waitFor({state: 'visible'});
        await this.page.locator('//span[text()="Leads"]').click();
        await this.page.locator('//button[normalize-space()="New Lead"]').waitFor({state: 'visible'});
        await this.page.locator('//button[normalize-space()="New Lead"]').click();
        //await this.page.waitForLoadState();
        
        await this.page.locator('//input[@name="Company"]').fill(company);
        await this.page.locator('//input[@name="FirstName"]').fill('Aloha');
        await this.page.locator('//input[@name="LastName"]').fill(lastName);
        await this.page.locator('//input[@name="Email"]').fill(email);

        await this.page.locator('//button[@name="Industry"]').click();
        await this.page.locator('//lightning-base-combobox-item[@data-value="Healthcare"]').click();
        await this.page.mouse.wheel(0, 600);    
        await this.page.locator('//textarea[@name="Street"]').fill('Test street');
        await this.page.locator('//input[@name="City"]').fill('Soweto');
        await this.page.locator('//input[@name="PostalCode"]').fill('ABC455');    
        await this.page.locator('//button[@aria-label="Country"]').click();
        await this.page.locator('//lightning-base-combobox-item[@data-value="South Africa"]').click();
        await this.page.locator("//label[normalize-space()='State / Province']/following-sibling::div//input").fill('Limpopo');
        await this.page.locator('//button[@class="slds-button slds-button_brand"]').click();
        console.log('Lead created successfully');
        await this.page.locator('//button[text()="Register as Account"]').waitFor({state: 'visible'});
        //await this.page.waitForTimeout(7000);
        await this.page.locator('//button[text()="Register as Account"]').click();
        await this.page.waitForTimeout(7000);
        await this.page.locator('button').filter({ hasText: 'Confirm' }).click();
        console.log('Lead registered successfully');
        
    }
}
