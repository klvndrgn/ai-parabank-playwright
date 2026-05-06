import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.ts';

/**
 * Handles opening new bank accounts.
 *
 * URL: /parabank/openaccount.htm
 */
export class OpenAccountPage extends BasePage {
  readonly pageTitle: Locator;
  readonly accountOpenedHeading: Locator;
  readonly accountTypeSelect: Locator;
  readonly fromAccountSelect: Locator;
  readonly openAccountButton: Locator;
  readonly resultMessage: Locator;
  readonly newAccountId: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole('heading', { name: 'Open New Account' });
    this.accountOpenedHeading = page.getByRole('heading', {
      name: 'Account Opened!',
    });
    this.accountTypeSelect = page.locator('#type');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.openAccountButton = page.getByRole('button', {
      name: 'Open New Account',
    });
    this.resultMessage = page.getByText('Congratulations, your account is now open.');
    this.newAccountId = page.locator('#newAccountId');
  }

  async goto(): Promise<void> {
    await this.navigateTo('index.htm');
    await this.openNewAccountLink.click();
  }

  async openAccount(
    type: 'CHECKING' | 'SAVINGS',
    fromAccountId?: string,
  ): Promise<void> {
    await expect(this.fromAccountSelect.locator('option')).not.toHaveCount(0);
    const value = type === 'CHECKING' ? '0' : '1';
    await this.accountTypeSelect.selectOption(value);
    if (fromAccountId) {
      await this.fromAccountSelect.selectOption(fromAccountId);
    }
    await Promise.all([
      this.page.waitForResponse((response) =>
        response.url().includes('/services_proxy/bank/createAccount'),
      ),
      this.openAccountButton.click(),
    ]);
  }

  async openSavingsAccount(fromAccountId?: string): Promise<void> {
    await this.openAccount('SAVINGS', fromAccountId);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toContainText('Open New Account');
    await expect(this.accountTypeSelect).toBeVisible();
    await expect(this.openAccountButton).toBeVisible();
  }

  async expectSuccess(): Promise<void> {
    await expect(this.accountOpenedHeading).toBeVisible();
    await expect(this.resultMessage).toBeVisible();
    await expect(this.newAccountId).toBeVisible();
  }

  async getNewAccountId(): Promise<string> {
    const text = await this.newAccountId.textContent();
    if (!text) throw new Error('New account ID not found');
    return text.trim();
  }

  async clickNewAccount(): Promise<void> {
    const accountId = await this.getNewAccountId();
    await this.page.getByRole('link', { name: accountId }).click();
  }
}
