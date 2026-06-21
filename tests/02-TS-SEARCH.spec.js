const {test, expect} = require('@playwright/test');
const {POManager} = require ('../PageObjects/POManager');

// Test Data 
const SEARCH_DATA = {
  exactProduct: 'Build your own cheap computer',
  partialKeyword: 'diamon',
  advancedKeyword: 'phone',
  advancedCategory: 'Electronics',
};

test('TC-SEARCH-001 | Exact product name match', async ({page})=>
 {
 
  const poManager  = new POManager(page);
  const homePage   = poManager.getHomePage();
  const searchPage = poManager.getSearchPage();

  await homePage.goTo();

  await homePage.searchWithKeyword(SEARCH_DATA.exactProduct);

  await expect(page).toHaveURL('/search?q='+new URLSearchParams({query: SEARCH_DATA.exactProduct}).toString().split('=')[1]);
  await searchPage.verifyKeywordInSearchResultsTitle(SEARCH_DATA.exactProduct);
  await expect(page.locator('.search-results')).not.toContainText('No products were found');
   
 });

 
 test('TC-SEARCH-002 | Partial keyword / wildcard search', async ({page})=>
 {
 
  const poManager  = new POManager(page);
  const homePage   = poManager.getHomePage();
  const searchPage = poManager.getSearchPage();

  await homePage.goTo();
  await homePage.searchWithKeyword(SEARCH_DATA.partialKeyword);

  await expect(page).toHaveURL('/search?q='+new URLSearchParams({query: SEARCH_DATA.partialKeyword}).toString().split('=')[1]);
  await searchPage.verifyKeywordInSearchResultsTitle(SEARCH_DATA.partialKeyword);
  await expect(page.locator('.search-results')).not.toContainText('No products were found');
   
 });
 
 test('TC-SEARCH-003 | Advanced filtered search by category', async ({page})=>
 {
 
  const poManager  = new POManager(page);
  const searchPage = poManager.getSearchPage();

  await searchPage.goTo();
  await expect(page).toHaveURL(/search/);

  await searchPage.applyAdvancedSearch(SEARCH_DATA.advancedKeyword, SEARCH_DATA.advancedCategory);

  await searchPage.verifyKeywordInSearchResultsTitle(SEARCH_DATA.advancedKeyword);
  await expect(page.locator('.search-results')).not.toContainText('No products were found');
  await searchPage.verifyProductsBelongToCategory(SEARCH_DATA.advancedCategory); 
 });
