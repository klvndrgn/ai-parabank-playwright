import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * Handles loan request flows.
 *
 * URL: /parabank/requestloan.htm
 */
export class RequestLoanPage extends BasePage {
  readonly pageTitle: Locator;
  readonly loanAmountInput: Locator;
  readonly downPaymentInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly applyButton: Locator;
  readonly resultTitle: Locator;
  readonly statusText: Locator;
  readonly approvedMessage: Locator;
  readonly newAccountId: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole("heading", { name: "Apply for a Loan" });
    this.loanAmountInput = page.locator("#amount");
    this.downPaymentInput = page.locator("#downPayment");
    this.fromAccountSelect = page.locator("#fromAccountId");
    this.applyButton = page.locator('input[value="Apply Now"]');
    this.resultTitle = page.getByRole("heading", {
      name: "Loan Request Processed",
    });
    this.statusText = page.locator("#loanStatus");
    this.approvedMessage = page.locator("#loanRequestApproved");
    this.newAccountId = page.locator("#newAccountId");
    this.errorMessage = page.locator(".error, #showError");
  }

  async goto(): Promise<void> {
    await this.navigateTo("requestloan.htm");
  }

  async requestLoan(
    amount: string,
    downPayment: string,
    fromAccountId?: string,
  ): Promise<void> {
    await this.loanAmountInput.fill(amount);
    await this.downPaymentInput.fill(downPayment);
    if (fromAccountId) {
      await this.fromAccountSelect.selectOption(fromAccountId);
    }
    await this.applyButton.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toContainText("Apply for a Loan");
  }

  async expectApproved(): Promise<void> {
    await expect(this.resultTitle).toContainText("Loan Request Processed");
    await expect(this.statusText).toContainText("Approved");
    await expect(this.approvedMessage).toBeVisible();
  }

  async expectError(): Promise<void> {
    await expect(
      this.errorMessage.filter({ visible: true }).first(),
    ).toBeVisible();
  }

  async expectLoanError(): Promise<void> {
    await expect(
      this.page.getByText(
        "We cannot grant a loan in that amount with the given down payment.",
      ),
    ).toBeVisible();
  }
}
