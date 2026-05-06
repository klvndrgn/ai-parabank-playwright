import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * Payee data for the Bill Pay form.
 */
export interface PayeeData {
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  accountNumber: string;
  verifyAccountNumber: string;
}

/**
 * BillPayPage — handles online bill payment.
 *
 * URL: /parabank/billpay.htm
 */
export class BillPayPage extends BasePage {
  // ── Locators ──
  readonly pageTitle: Locator;
  readonly payeeNameInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly accountNumberInput: Locator;
  readonly verifyAccountNumberInput: Locator;
  readonly amountInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly sendPaymentButton: Locator;
  readonly resultMessage: Locator;
  readonly resultPayeeName: Locator;
  readonly resultAmount: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole("heading", { name: "Bill Pay" });
    this.payeeNameInput = page.locator('input[name="payee.name"]');
    this.streetInput = page.locator('input[name="payee.address.street"]');
    this.cityInput = page.locator('input[name="payee.address.city"]');
    this.stateInput = page.locator('input[name="payee.address.state"]');
    this.zipCodeInput = page.locator('input[name="payee.address.zipCode"]');
    this.phoneNumberInput = page.locator('input[name="payee.phoneNumber"]');
    this.accountNumberInput = page.locator('input[name="payee.accountNumber"]');
    this.verifyAccountNumberInput = page.locator('input[name="verifyAccount"]');
    this.amountInput = page.locator('input[name="amount"]');
    this.fromAccountSelect = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[value="Send Payment"]');
    this.resultMessage = page.getByRole("heading", {
      name: "Bill Payment Complete",
    });
    this.resultPayeeName = page.locator("#payeeName");
    this.resultAmount = page.locator("#amount");
    this.errorMessages = page.locator("span.error");
  }

  // ── Navigation ──

  async goto(): Promise<void> {
    await this.navigateTo("billpay.htm");
  }

  // ── Actions ──

  async payBill(
    payee: PayeeData,
    amount: string,
    fromAccountId?: string,
  ): Promise<void> {
    await this.payeeNameInput.fill(payee.name);
    await this.streetInput.fill(payee.street);
    await this.cityInput.fill(payee.city);
    await this.stateInput.fill(payee.state);
    await this.zipCodeInput.fill(payee.zipCode);
    await this.phoneNumberInput.fill(payee.phoneNumber);
    await this.accountNumberInput.fill(payee.accountNumber);
    await this.verifyAccountNumberInput.fill(payee.verifyAccountNumber);
    await this.amountInput.fill(amount);
    if (fromAccountId) {
      await this.fromAccountSelect.selectOption(fromAccountId);
    }
    await this.sendPaymentButton.click();
  }

  // ── Assertions ──

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toContainText("Bill Pay");
  }

  async expectSuccess(payeeName: string, amount: string): Promise<void> {
    await expect(this.resultMessage).toContainText("Bill Payment Complete");
    await expect(this.resultPayeeName).toContainText(payeeName);
    await expect(this.resultAmount).toContainText(amount);
  }

  async expectError(): Promise<void> {
    await expect(
      this.errorMessages.filter({ visible: true }).first(),
    ).toBeVisible();
  }

  async expectAccountMismatchError(): Promise<void> {
    await expect(
      this.page.getByText("The account numbers do not match"),
    ).toBeVisible();
  }

  async expectAmountEmptyError(): Promise<void> {
    await expect(
      this.page.getByText("The amount cannot be empty."),
    ).toBeVisible();
  }
}
