const { expect } = require("@playwright/test");

// @ts-check
/** @typedef {import('@playwright/test').Page} Page */

class SearchPage{
    
  /** @param {Page} page */
    constructor(page){
        this.page = page;
        this.searchResult = page.locator(".search-results");
        this.searchResultItems = this.searchResult.locator(".product-item");
        this.searchResultItemsTitle = this.searchResultItems.locator(".product-title");
        this.searchInput = page.locator('#Q');
        this.advancedCheckbox = page.getByRole('checkbox', { name: 'Advanced search' });
        this.categoryDropdown = page.getByRole('combobox', { name: 'Category' });
        this.subCatCheckbox = page.getByLabel('Automatically search sub categories');
        this.searchBtn = page.locator('form').filter({ hasText: 'Search keyword: Advanced' }).getByRole('button');
        this.breadcrumbItems = page.locator('.breadcrumb li span[itemprop="title"]');
        this.currentItem = page.locator('.breadcrumb strong.current-item');
        this.addToCartButtons = this.searchResultItems.locator('.product-box-add-to-cart-button');

        this.cartLink         = page.locator('.header-links').getByRole('link', { name: 'Shopping cart' });
        this.cartQtyBadge     = page.locator('.header-links .cart-qty');

        this.notificationBar  = page.locator('#bar-notification');
        this.notificationMsg  = page.locator('#bar-notification p');
        this.notificationClose = page.locator('#bar-notification .close');


    }
    async goTo()
{
    await this.page.goto('/search');
}
    async searchWithKeywordAdvanced (keyword){
        await this.searchInput.fill(keyword);
        await this.searchBtn.click();
    }
   
    async verifyKeywordInSearchResultsTitle(keyword) {
    await this.searchResult.first().waitFor({ state: 'visible' });;

    const count = await this.searchResultItemsTitle.count();

    expect(count, 'Expected at least one search result, but found none.').toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const titleLocator = this.searchResultItemsTitle.nth(i);
      const titleText = (await titleLocator.innerText()).trim();

      await expect(titleLocator).toContainText(keyword,{ ignoreCase: true });
    }
  }
    async verifyKeywordNOTFound() {
      await this.searchResult.first().waitFor({ state: 'visible' });
      await expect(this.searchResult).toContainText('No products were found');

    }
    
    async applyAdvancedSearch(keyword, categoryLabel) {
      await this.searchInput.fill(keyword);
      await this.advancedCheckbox.check();
      await this.categoryDropdown.selectOption({ label: categoryLabel });
      await this.subCatCheckbox.check();
      await this.searchBtn.click();
}    
async verifyProductsBelongToCategory(expectedCategory) {

  await this.searchResult.first().waitFor({ state: 'visible' });
  const count = await this.searchResultItems.count();
  expect(count, 'Expected at least one search result').toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {

    await this.searchResultItems.nth(i).locator('.product-title a').click();
    await this.currentItem.waitFor({ state: 'visible' });

    const categoryBreadcrumb = this.breadcrumbItems.nth(1);

  await expect(
    categoryBreadcrumb,
    `Expected breadcrumb category to be "${expectedCategory}" but got something else`
  ).toHaveText(expectedCategory, { ignoreCase: true });

    // Go back to results
    await this.page.goBack();
    await this.searchResult.first().waitFor({ state: 'visible' });
  }
}


async addFirstResultToCart() {
  await this.searchResult.first().waitFor({ state: 'visible' });

  const count = await this.searchResultItems.count();
  expect(count, 'Expected at least one search result to add to cart').toBeGreaterThan(0);
  await this.searchResultItems.first()
    .locator('.product-box-add-to-cart-button')
    .click();
}


  async waitForSuccessNotification() {
    await this.notificationBar.waitFor({ state: 'visible' });
  }

  async getNotificationText() {
    await this.notificationBar.waitFor({ state: 'visible' });
    return (await this.notificationMsg.innerText()).trim();
  }


  async verifyCartBadgeCount(expectedCount) {
    await expect(
      this.cartQtyBadge,
      `Expected cart badge to show (${expectedCount})`
    ).toHaveText(`(${expectedCount})`);
  }
  async navigateToCart() {
    await this.cartLink.click();
  }

}

module.exports = {SearchPage};