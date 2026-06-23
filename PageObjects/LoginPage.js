const { expect } = require("@playwright/test");

// @ts-check
/** @typedef {import('@playwright/test').Page} Page */

class LoginPage{
    
  /** @param {Page} page */
    constructor(page){
        this.page = page;
        this.email = page.getByRole('textbox', { name: 'Email' });//.fill('user@example.com');
        this.password = page.getByRole('textbox', { name: 'Password:' });
        this.loginBtn = page.getByRole('button', { name: 'Log in' });

    }
   
    async enterLoginEmail(Email) {
        await this.email.fill(Email);

    }
    async enterLoginPassword(Password) {
        await this.password.fill(Password);

    }
    async clickOnLogin() {
        await this.loginBtn.click();

    }

}

module.exports = {LoginPage};