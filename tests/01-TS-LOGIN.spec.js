const {test, expect} = require('@playwright/test');
const {POManager} = require ('../PageObjects/POManager');

// ─── Test Data ───────────────────────────────────────────────────────────────
const VALID_USER = {
  email: 'mn0@gmail.com',  
  password: 'mn0@gmail.com',        
};

const INVALID_USER = {
  email: 'invalid_user@example.com',
  password: 'WrongPassword',
};

test('TC-LOGIN-001 | Successful login with valid credentials', async ({page})=>
 {
  const poManager  = new POManager(page);
  const homePage   = poManager.getHomePage();
  const loginPage  = poManager.getLoginPage();

  await homePage.goTo();
  await homePage.navigateToLogin();
  await expect(page).toHaveURL(/login/);

  await loginPage.enterLoginEmail(VALID_USER.email);
  await loginPage.enterLoginPassword(VALID_USER.password);

  await loginPage.clickOnLogin();

  //  Assert successful login
  await expect(page).toHaveURL(/\//);                                              
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();       
  await expect(page.getByRole('link', { name: VALID_USER.email })).toBeVisible();       
  await expect(page.getByRole('link', { name: 'Log in' })).not.toBeVisible(); 
   
 });

 
 test.only('TC-LOGIN-002 | Login rejection with invalid credentials', async ({page})=>
 {
 
  const poManager  = new POManager(page);
  const homePage   = poManager.getHomePage();
  const loginPage  = poManager.getLoginPage();

  await homePage.goTo();
  await homePage.navigateToLogin();
  await expect(page).toHaveURL(/login/);

  await loginPage.enterLoginEmail(INVALID_USER.email);
  await loginPage.enterLoginPassword(INVALID_USER.password);
  await loginPage.clickOnLogin();

  // Step 6 – Assert the user is NOT logged in
  await expect(page).toHaveURL(/login/);                                         
  await expect(page.getByRole('link', { name: 'Log out' })).not.toBeVisible();     

  const errorMsg = page.locator('.validation-summary-errors');
  await expect(errorMsg).toBeVisible();
  await expect(errorMsg).toContainText("Login was unsuccessful");
   
 });
