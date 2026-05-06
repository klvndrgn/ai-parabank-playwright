import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * AccountsPage — Accounts Overview page showing all customer accounts.
 *
 * URL: /parabank/overview.htm
 */
export class AccountsPage extends BasePage {
  // ── Locators ──
  readonly pageTitle: Locator;
  readonly accountsTable: Locator;
  readonly accountRows: Locator;
  readonly totalBalance: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole("heading", { name: "Accounts Overview" });
    this.accountsTable = page.locator("#accountTable");
    this.accountRows = page.locator("#accountTable tbody tr");
    this.totalBalance = page.locator("#accountTable tfoot td:nth-child(2)");
  }

  // ── Navigation ──

  async goto(): Promise<void> {
    await this.navigateTo("overview.htm");
  }

  // ── Actions ──

  /** Click on a specific account by its ID */
  async clickAccount(accountId: string): Promise<void> {
    await this.page.getByRole("link", { name: accountId }).click();
  }

  /** Get all visible account IDs from the overview table */
  async getAccountIds(): Promise<string[]> {
    await this.accountsTable.waitFor({ state: "visible" });
    await expect(this.accountRows).not.toHaveCount(0);

    const links = this.accountsTable.locator("tbody tr td:first-child a");
    const count = await links.count();
    const ids: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await links.nth(i).textContent();
      if (text) ids.push(text.trim());
    }
    return ids;
  }

  /** Get the first account ID (useful for default account operations) */
  async getFirstAccountId(): Promise<string> {
    const ids = await this.getAccountIds();
    if (ids.length === 0) throw new Error("No accounts found");
    return ids[0];
  }

  // ── Assertions ──

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.accountsTable).toBeVisible();
  }

  async expectAccountVisible(accountId: string): Promise<void> {
    await expect(
      this.page.getByRole("link", { name: accountId }),
    ).toBeVisible();
  }
}
