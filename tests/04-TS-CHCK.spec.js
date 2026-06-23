const {test, expect} = require('@playwright/test');
const {POManager} = require ('../PageObjects/POManager');

// Test Data 
const VALID_USER = {
  email:    'mn0@gmail.com',
  password: 'mn0@gmail.com',
};

const PRODUCT = {
  searchKeyword:     'Computing and Internet',
  expectedUnitPrice: 10.00,
  expectedQty:       1,
};
test('TC-CHCK-001 | End-to-end checkout as authenticated user', async ({page})=>
 {
 
  const poManager    = new POManager(page);
  const loginPage    = poManager.getLoginPage();
  const homePage     = poManager.getHomePage();
  const searchPage   = poManager.getSearchPage();
  const cartPage     = poManager.getCartPage();
  const checkoutPage = poManager.getCheckoutPage();

    await homePage.goTo();
    await homePage.navigateToLogin();
    await expect(page).toHaveURL(/login/);
  
    await loginPage.enterLoginEmail(VALID_USER.email);
    await loginPage.enterLoginPassword(VALID_USER.password);
    await loginPage.clickOnLogin();
    await expect(page).toHaveURL(/\//);                                              


  await homePage.searchWithKeyword(PRODUCT.searchKeyword);
  await expect(page).toHaveURL(/search/i);
  await searchPage.addFirstResultToCart();
  await searchPage.waitForSuccessNotification();

  await cartPage.goTo();
  await expect(page).toHaveURL(/cart/i);
  await cartPage.verifyCartRowData({
    expectedProductName: PRODUCT.searchKeyword,
    expectedUnitPrice:   PRODUCT.expectedUnitPrice,
    expectedQty:         PRODUCT.expectedQty,
  });
  await cartPage.acceptTermsAndCheckout();
  await expect(page).toHaveURL(/checkout/i);

  await checkoutPage.completeBillingStep();
  await checkoutPage.completeShippingStep();
  await checkoutPage.completeShippingMethodStep();
  await checkoutPage.completePaymentMethodStep();
  await checkoutPage.completePaymentInfoStep();
  await checkoutPage.confirmOrder();
  const orderNumber = await checkoutPage.verifyOrderCompleted();
  console.log(`TC-CHCK-001 PASSED — Order Number: ${orderNumber}`);
   
 });

 
