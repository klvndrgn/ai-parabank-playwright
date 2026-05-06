import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * TransferFundsPage — handles fund transfers between accounts.
 *
 * URL: /parabank/transfer.htm
 */
export class TransferFundsPage extends BasePage {
  // ── Locators ──
  readonly pageTitle: Locator;
  readonly amountInput: Locator;
  readonly fromAccountSelect: Locator;
  readonly toAccountSelect: Locator;
  readonly transferButton: Locator;
  readonly resultMessage: Locator;
  readonly resultAmount: Locator;
  readonly fromAccountResult: Locator;
  readonly toAccountResult: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole("heading", { name: "Transfer Funds" });
    this.amountInput = page.locator("#amount");
    this.fromAccountSelect = page.locator("#fromAccountId");
    this.toAccountSelect = page.locator("#toAccountId");
    this.transferButton = page.locator('input[value="Transfer"]');
    this.resultMessage = page.getByRole("heading", {
      name: "Transfer Complete!",
    });
    this.resultAmount = page.locator("#amountResult");
    this.fromAccountResult = page.locator("#fromAccountIdResult");
    this.toAccountResult = page.locator("#toAccountIdResult");
    this.errorMessage = page.locator("span.error");
  }

  // ── Navigation ──

  async goto(): Promise<void> {
    await this.navigateTo("transfer.htm");
  }

  // ── Actions ──

  async transfer(
    amount: string,
    fromAccountId?: string,
    toAccountId?: string,
  ): Promise<void> {
    await this.amountInput.fill(amount);
    if (fromAccountId) {
      await this.fromAccountSelect.selectOption(fromAccountId);
    }
    if (toAccountId) {
      await this.toAccountSelect.selectOption(toAccountId);
    }
    await this.transferButton.click();
  }

  // ── Assertions ──

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toContainText("Transfer Funds");
  }

  async expectSuccess(amount: string): Promise<void> {
    await expect(this.resultMessage).toBeVisible();
    await expect(
      this.page.getByText(`$${amount} has been transferred`),
    ).toBeVisible();
  }

  async expectError(): Promise<void> {
    await expect(this.errorMessage.locator(":visible").first()).toBeVisible();
  }
}
