class HomePage
{
    constructor(page){
        this.page = page;
        this.register = page.getByRole('link', { name: 'Register' });
        this.login = page.getByRole('link', { name: 'Log in' });
        this.shoppingcart = page.locator('.header').getByRole('link', { name: 'Shopping cart' });
      
        this.shipping_returns = page.locator('.footer').getByRole('link', { name: 'Shipping & Returns' });

        this.searchbox = page.locator('#small-searchterms');
        this.searchbtn = page.getByRole('button', { name: 'Search' });
    }

    async goTo()
{
    await this.page.goto('/');
}
    async navigateToRegister()
{
    await this.register.click();
}
    async navigateToLogin()
{
    await this.login.click();
}

    async navigateToShoppingCart()
{
    await this.shoppingcart.click();
}

    async searchWithKeyword (keyword){
        await this.searchbox.fill(keyword);
        await this.searchbtn.click();
    }

}
module.exports = {HomePage};