const {HomePage} = require ('./HomePage');
const {SearchPage} = require ('./SearchPage');
const {LoginPage} =  require ('./LoginPage');
const {CartPage} = require ('./CartPage');
const {CheckoutPage} = require ('./CheckoutPage');

class POManager {
    constructor (page){
        this.page = page;
        this.HomePage = new HomePage (this.page);
        this.SearchPage = new SearchPage(this.page);
        this.LoginPage = new LoginPage(this.page);
        this.CartPage = new CartPage(this.page);
        this.CheckoutPage = new CheckoutPage(this.page);
    }
    
    
getHomePage()
{
    return this.HomePage;
}
getSearchPage()
{
    return this.SearchPage;
}
getLoginPage()
{
    return this.LoginPage;

}
getCartPage()
{
    return this.CartPage;
}
getCheckoutPage()
{
    return this.CheckoutPage;
}
}
module.exports = {POManager};