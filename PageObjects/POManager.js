const {HomePage} = require ('./HomePage');
const {SearchPage} = require ('./SearchPage');

class POManager {
    constructor (page){
        this.page = page;
        this.HomePage = new HomePage (this.page);
        this.SearchPage = new SearchPage(this.page);
    }
    
    
    getHomePage()
{
    return this.HomePage;
}
getSearchPage()
{
    return this.SearchPage;
}
}
module.exports = {POManager};