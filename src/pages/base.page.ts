import { Page, Locator } from "@playwright/test";

/**
 * BasePage — shared foundation for all page objects.
 *
 * Provides common navigation helpers, wait utilities,
 * and a consistent constructor pattern.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ──────────────────────────────────────────
  //  Navigation helpers
  // ──────────────────────────────────────────

  /** Navigate to a path relative to baseURL */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: "domcontentloaded" });
  }

  /** Get the current page title */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /** Get the current page URL */
  getCurrentUrl(): string {
    return this.page.url();
  }

  // ──────────────────────────────────────────
  //  Wait helpers
  // ──────────────────────────────────────────

  /** Wait for the page to reach network-idle state */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  /** Wait for a specific URL pattern */
  async waitForUrl(urlPattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern);
  }

  /** Wait for an element to be visible */
  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible" });
  }

  // ──────────────────────────────────────────
  //  Common UI elements (ParaBank shared)
  // ──────────────────────────────────────────

  /** Left panel navigation links (visible when logged in) */
  get accountsOverviewLink(): Locator {
    return this.page.getByRole("link", { name: "Accounts Overview" });
  }

  get transferFundsLink(): Locator {
    return this.page.getByRole("link", { name: "Transfer Funds" });
  }

  get billPayLink(): Locator {
    return this.page.getByRole("link", { name: "Bill Pay" });
  }

  get findTransactionsLink(): Locator {
    return this.page.getByRole("link", { name: "Find Transactions" });
  }

  get updateContactInfoLink(): Locator {
    return this.page.getByRole("link", { name: "Update Contact Info" });
  }

  get requestLoanLink(): Locator {
    return this.page.getByRole("link", { name: "Request Loan" });
  }

  get logOutLink(): Locator {
    return this.page.getByRole("link", { name: "Log Out" });
  }

  get openNewAccountLink(): Locator {
    return this.page.getByRole("link", { name: "Open New Account" });
  }

  // ──────────────────────────────────────────
  //  Common actions
  // ──────────────────────────────────────────

  /** Log out of the current session */
  async logout(): Promise<void> {
    await this.logOutLink.click();
  }
}
