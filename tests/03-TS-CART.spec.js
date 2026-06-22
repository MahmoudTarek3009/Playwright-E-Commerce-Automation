const {test, expect} = require('@playwright/test');
const {POManager} = require ('../PageObjects/POManager');

//  Test Data 
const CART_DATA = {
  searchKeyword: 'Computing and Internet',
  expectedUnitPrice: 10.00,
  expectedQty: 1,
  successMessage: 'The product has been added to your shopping cart',
};
test.only('TC-CART-001 | Add item and verify cart badge update', async ({page})=>
 {
 
  const poManager  = new POManager(page);
  const homePage   = poManager.getHomePage();
  const searchPage = poManager.getSearchPage();
  const cartPage   = poManager.getCartPage();

  await homePage.goTo();
  await homePage.searchWithKeyword(CART_DATA.searchKeyword);
  await searchPage.verifyCartBadgeCount(0);

  await expect(page).toHaveURL(/search\?q=.*/);

  await searchPage.addFirstResultToCart();
  await searchPage.waitForSuccessNotification();
  const notificationText = await searchPage.getNotificationText();
  expect(
    notificationText,
    'Success notification message mismatch'
  ).toContain(CART_DATA.successMessage);
  await searchPage.verifyCartBadgeCount(1);
   
 });

 
 test('TC-CART-002 | Cart state persistence across navigation', async ({page})=>
 {
 
  const poManager = new POManager(page);
  const homePage = poManager.getHomePage();
  const searchPage = poManager.getSearchPage();
  const cartPage = poManager.getCartPage();

  await homePage.goTo();
  await homePage.searchWithKeyword(CART_DATA.searchKeyword);
  await searchPage.addFirstResultToCart();
  await searchPage.waitForSuccessNotification();

  await searchPage.navigateToCart();
  await expect(page).toHaveURL(/cart/);

  await cartPage.verifyCartRowData({
    expectedProductName: CART_DATA.searchKeyword,
    expectedUnitPrice:   CART_DATA.expectedUnitPrice,
    expectedQty:         CART_DATA.expectedQty,
  });
   
 });
