const { expect } = require("@playwright/test");

// @ts-check
/** @typedef {import('@playwright/test').Page} Page */

class CartPage {

  /** @param {Page} page */
  constructor(page) {
    this.page = page;

    this.cartTable        = page.locator('.cart');
    this.cartRows         = page.locator('.cart tbody tr');
    this.rowProductName   = page.locator('.cart tbody tr .product a');
    this.rowUnitPrice     = page.locator('.cart tbody tr .product-unit-price');
    this.rowQtyInput      = page.locator('.cart tbody tr .qty-input');
    this.rowSubtotal      = page.locator('.cart tbody tr .product-subtotal');

    this.orderSubtotal    = page.locator('.cart-total .product-price').nth(0);
    this.orderTotal       = page.getByRole('row', { name: 'Total: 10.00', exact: true }).getByRole('strong');

    this.tosCheckbox      = page.locator('#termsofservice');
    this.checkoutBtn      = page.locator('#checkout');

  }


  async goTo() {
    await this.page.goto('/cart');
  }


  async verifyCartRowData({ expectedProductName, expectedUnitPrice, expectedQty }) {

    await this.cartTable.waitFor({ state: 'visible' });

    // Product name
    await expect(
      this.rowProductName,
      `Product name mismatch`
    ).toContainText(expectedProductName, { ignoreCase: true });

    // Unit price
    const unitPriceText = (await this.rowUnitPrice.innerText()).trim();
    const actualUnitPrice = parseFloat(unitPriceText.replace(/[^0-9.]/g, ''));
    expect(
      actualUnitPrice,
      `Unit price mismatch — expected ${expectedUnitPrice}, got ${actualUnitPrice}`
    ).toBe(expectedUnitPrice);

    // Quantity
    const actualQty = parseInt(await this.rowQtyInput.inputValue());
    expect(
      actualQty,
      `Quantity mismatch — expected ${expectedQty}, got ${actualQty}`
    ).toBe(expectedQty);

    // Row subtotal = unit price × quantity
    const subtotalText = (await this.rowSubtotal.innerText()).trim();
    const actualSubtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
    const expectedSubtotal = parseFloat((expectedUnitPrice * expectedQty).toFixed(2));
    expect(
      actualSubtotal,
      `Row subtotal mismatch — expected ${expectedSubtotal}, got ${actualSubtotal}`
    ).toBe(expectedSubtotal);

    // Order summary subtotal matches row subtotal
    const orderSubtotalText = (await this.orderSubtotal.innerText()).trim();
    const actualOrderSubtotal = parseFloat(orderSubtotalText.replace(/[^0-9.]/g, ''));
    expect(
      actualOrderSubtotal,
      `Order subtotal mismatch — expected ${expectedSubtotal}, got ${actualOrderSubtotal}`
    ).toBe(expectedSubtotal);
  }

    async acceptTermsAndCheckout() {
    await this.tosCheckbox.check();
    await expect(this.tosCheckbox).toBeChecked();
    await this.checkoutBtn.click();
  }

}

module.exports = { CartPage };