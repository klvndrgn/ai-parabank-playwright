import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page.ts";

/**
 * Handles user authentication on the ParaBank home page.
 *
 * URL: /parabank/index.htm
 */
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly emptyCredentialsErrorMessage: Locator;
  readonly invalidCredentialsErrorMessage: Locator;
  readonly registerLink: Locator;
  readonly forgotLoginLink: Locator;
  readonly welcomeMessage: Locator;
  readonly accountServicesHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole("button", { name: "Log In" });
    this.emptyCredentialsErrorMessage = page.getByText(
      "Please enter a username and password.",
    );
    this.invalidCredentialsErrorMessage = page.getByText(
      "The username and password could not be verified.",
    );
    this.registerLink = page.getByRole("link", { name: "Register" });
    this.forgotLoginLink = page.getByRole("link", {
      name: "Forgot login info?",
    });
    this.welcomeMessage = page.locator("#leftPanel .smallText");
    this.accountServicesHeading = page.getByRole("heading", {
      name: "Account Services",
    });
  }

  async goto(): Promise<void> {
    await this.navigateTo("index.htm");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async submitLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
  }

  async clickForgotLogin(): Promise<void> {
    await this.forgotLoginLink.click();
  }

  async logoutIfLoggedIn(): Promise<void> {
    if (await this.logOutLink.isVisible()) {
      await this.logout();
      await this.expectLoginFormVisible();
    }
  }

  async expectLoaded(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async expectLoggedIn(): Promise<void> {
    await expect(this.accountServicesHeading).toBeVisible();
    await expect(this.logOutLink).toBeVisible();
    await expect(this.accountsOverviewLink).toBeVisible();
  }

  async expectError(message?: string): Promise<void> {
    await expect(this.emptyCredentialsErrorMessage).toBeVisible();
    if (message) {
      await expect(this.emptyCredentialsErrorMessage).toContainText(message);
    }
  }

  async expectInvalidCredentialsError(): Promise<void> {
    await expect(this.invalidCredentialsErrorMessage).toBeVisible();
  }

  async expectLoginFormVisible(): Promise<void> {
    await this.expectLoaded();
  }
}
