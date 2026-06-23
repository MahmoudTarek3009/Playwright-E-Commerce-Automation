const { expect } = require("@playwright/test");

// @ts-check
/** @typedef {import('@playwright/test').Page} Page */

class CheckoutPage {

  /** @param {Page} page */
  constructor(page) {
    this.page = page;

    this.billingSection = page.locator('#checkout-step-billing');
    this.billingContinueBtn = page.locator('#opc-billing').getByRole('button', { name: 'Continue' });

    this.shippingSection = page.locator('#checkout-step-shipping');
    this.shippingContinueBtn = page.locator('#opc-shipping').getByRole('button', { name: 'Continue' });

    this.shippingMethodSection = page.locator('#checkout-step-shipping-method');
    this.shippingMethodGround = page.getByRole('radio', { name: 'Ground (0.00)' });
    this.shippingGroundLabel = page.locator('.shipping-method').getByText('Ground');
    this.shippingMethodContinueBtn = page.locator('#opc-shipping_method').getByRole('button', { name: 'Continue' });

    this.paymentMethodSection = page.locator('#checkout-step-payment-method');
    this.codRadioBtn = page.getByRole('radio', { name: 'Cash On Delivery (COD) (7.00' });
    this.codLabel = page.locator('.payment-method').getByText('Cash On Delivery');
    this.paymentMethodContinueBtn = page.locator('#opc-payment_method').getByRole('button', { name: 'Continue' });

    this.paymentInfoSection = page.locator('#checkout-step-payment-info');
    this.paymentInfoContinueBtn = page.locator('#opc-payment_info').getByRole('button', { name: 'Continue' });

    this.confirmSection = page.locator('#checkout-step-confirm-order');
    this.confirmOrderBtn = page.locator('#opc-confirm_order').getByRole('button', { name: 'Confirm' });

    this.completedTitle = page.locator('.title strong');
    this.orderNumberText = page.locator('ul.details li').first();
  }


  async completeBillingStep() {
    await this.billingSection.waitFor({ state: 'visible' });

    // Select existing/saved address (first radio = saved address on nopCommerce)
    const savedAddressOption = this.page.locator('#billing-address-select');
    if (await savedAddressOption.count() > 0) {
      // Dropdown exists — a saved address is available, leave it selected
      await expect(savedAddressOption).toBeVisible();
    }

    await this.billingContinueBtn.click();
    await this.billingSection.waitFor({ state: 'hidden' });
  }


  async completeShippingStep() {
    await this.shippingSection.waitFor({ state: 'visible' });

    const savedAddressOption = this.page.locator('#shipping-address-select');
    if (await savedAddressOption.count() > 0) {
      await expect(savedAddressOption).toBeVisible();
    }

    await this.shippingContinueBtn.click();
    await this.shippingSection.waitFor({ state: 'hidden' });
  }


  async completeShippingMethodStep() {
    await this.shippingMethodSection.waitFor({ state: 'visible' });

    // Select "Ground" shipping — first radio in the shipping method list
    const groundRadio = this.page.locator('.shipping-method input[type="radio"]').first();
    await groundRadio.check();
    await expect(groundRadio).toBeChecked();

    await this.shippingMethodContinueBtn.click();
    await this.shippingMethodSection.waitFor({ state: 'hidden' });
  }


  async completePaymentMethodStep() {
    await this.paymentMethodSection.waitFor({ state: 'visible' });

    // Select "Cash On Delivery"
    const codRadio = this.page.locator('.payment-method input[type="radio"]').first();
    await codRadio.check();
    await expect(codRadio).toBeChecked();

    await this.paymentMethodContinueBtn.click();
    await this.paymentMethodSection.waitFor({ state: 'hidden' });
  }


  async completePaymentInfoStep() {
    await this.paymentInfoSection.waitFor({ state: 'visible' });

    // COD has no form fields — just continue
    await this.paymentInfoContinueBtn.click();
    await this.paymentInfoSection.waitFor({ state: 'hidden' });
  }


  async confirmOrder() {
    await this.confirmSection.waitFor({ state: 'visible' });
    await this.confirmOrderBtn.click();
    await expect(this.page).toHaveURL(/checkout\/completed/i);
  }


  async verifyOrderCompleted() {
    await this.completedTitle.waitFor({ state: 'visible' });

    // Heading assertion
    await expect(
      this.completedTitle,
      'Completion heading not found'
    ).toContainText('Your order has been successfully processed!', { ignoreCase: true });

    // Order number must exist and be non-empty
    await expect(
      this.orderNumberText,
      'Order number element is missing'
    ).toBeVisible();

    const orderNumber = (await this.orderNumberText.innerText()).match(/\d+/)?.[0];
    expect(
      orderNumber.length,
      `Order number is empty — got: "${orderNumber}"`
    ).toBeGreaterThan(0);

    return orderNumber;
  }
}
module.exports = { CheckoutPage };