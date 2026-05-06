import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * Handles individual account detail and activity views.
 *
 * URL: /parabank/activity.htm?id={accountId}
 */
export class AccountDetailsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly activityHeading: Locator;
  readonly accountId: Locator;
  readonly accountType: Locator;
  readonly balance: Locator;
  readonly availableBalance: Locator;
  readonly activityPeriodSelect: Locator;
  readonly transactionTypeSelect: Locator;
  readonly goButton: Locator;
  readonly transactionTable: Locator;
  readonly transactionRows: Locator;
  readonly noTransactionsMessage: Locator;
  readonly colDate: Locator;
  readonly colTransaction: Locator;
  readonly colDebit: Locator;
  readonly colCredit: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole("heading", { name: "Account Details" });
    this.activityHeading = page.getByRole("heading", {
      name: "Account Activity",
    });
    this.accountId = page.locator("#accountId");
    this.accountType = page.locator("#accountType");
    this.balance = page.locator("#balance");
    this.availableBalance = page.locator("#availableBalance");
    this.activityPeriodSelect = page.locator("#month");
    this.transactionTypeSelect = page.locator("#transactionType");
    this.goButton = page.getByRole("button", { name: "Go" });
    this.transactionTable = page.locator("#transactionTable");
    this.transactionRows = page.locator("#transactionTable tbody tr");
    this.noTransactionsMessage = page.locator("#noTransactions");
    this.colDate = page.getByRole("columnheader", { name: "Date" });
    this.colTransaction = page.getByRole("columnheader", {
      name: "Transaction",
    });
    this.colDebit = page.getByRole("columnheader", { name: "Debit (-)" });
    this.colCredit = page.getByRole("columnheader", { name: "Credit (+)" });
  }

  async goto(accountId: string): Promise<void> {
    await this.navigateTo(`activity.htm?id=${accountId}`);
  }

  async selectActivityPeriod(period: string): Promise<void> {
    await this.activityPeriodSelect.selectOption(period);
  }

  async selectTransactionType(type: string): Promise<void> {
    await this.transactionTypeSelect.selectOption(type);
  }

  async clickGo(): Promise<void> {
    await this.goButton.click();
  }

  async filterActivity(period: string, type: string): Promise<void> {
    await this.selectActivityPeriod(period);
    await this.selectTransactionType(type);
    await this.clickGo();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.activityHeading).toBeVisible();
  }

  async expectAccountId(id: string): Promise<void> {
    await expect(this.accountId).toHaveText(id);
  }

  async expectTransactionsVisible(): Promise<void> {
    await expect(this.transactionTable).toBeVisible();
  }

  async expectNoTransactions(): Promise<void> {
    await expect(this.noTransactionsMessage).toBeVisible();
  }

  async expectTableHeadersVisible(): Promise<void> {
    await expect(this.colDate).toBeVisible();
    await expect(this.colTransaction).toBeVisible();
    await expect(this.colDebit).toBeVisible();
    await expect(this.colCredit).toBeVisible();
  }
}
