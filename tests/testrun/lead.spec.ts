import { test } from '@playwright/test';
import { LoginPage } from '../pages/Loginpage';
import { LeadsPage } from '../pages/Leadspage';
import { generateRandomEmail } from '../Util/TestData';
import { generateRandomCompany } from '../Util/TestData';
import { generateRandomLastname } from '../Util/TestData';
test('Create Lead', async ({ page }) => {

    await page.goto('https://faronics--ln.sandbox.my.site.com/pcn/s/login');
//Comment
    const loginPage = new LoginPage(page);
    const leadsPage = new LeadsPage(page);

    await loginPage.login(
        'user19980@yopmail.com',
        'Aloha@1234'
    );
    console.log('Login successful');
    const email = generateRandomEmail();
    //console.log('Generated Email:', email);
   
    const company = generateRandomCompany();
    //console.log('Generated Company Name:', company);

    const lastName = generateRandomLastname();
    //console.log('Generated Last Name:', lastName);
    await leadsPage.createLead(email, company, lastName);

})

