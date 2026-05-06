import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./base.page.ts";

export interface RegistrationData {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
  confirmPassword: string;
}

/**
 * Handles new user registration on ParaBank.
 *
 * URL: /parabank/register.htm
 */
export class RegisterPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[id="customer.firstName"]');
    this.lastNameInput = page.locator('[id="customer.lastName"]');
    this.streetInput = page.locator('[id="customer.address.street"]');
    this.cityInput = page.locator('[id="customer.address.city"]');
    this.stateInput = page.locator('[id="customer.address.state"]');
    this.zipCodeInput = page.locator('[id="customer.address.zipCode"]');
    this.phoneNumberInput = page.locator('[id="customer.phoneNumber"]');
    this.ssnInput = page.locator('[id="customer.ssn"]');
    this.usernameInput = page.locator('[id="customer.username"]');
    this.passwordInput = page.locator('[id="customer.password"]');
    this.confirmPasswordInput = page.locator("#repeatedPassword");
    this.registerButton = page.getByRole("button", { name: "Register" });
    this.successMessage = page.locator("#rightPanel h1");
    this.errorMessages = page.locator(".error");
  }

  async goto(): Promise<void> {
    await this.navigateTo("register.htm");
  }

  async register(data: RegistrationData): Promise<void> {
    await this.fillField(this.firstNameInput, data.firstName);
    await this.fillField(this.lastNameInput, data.lastName);
    await this.fillField(this.streetInput, data.street);
    await this.fillField(this.cityInput, data.city);
    await this.fillField(this.stateInput, data.state);
    await this.fillField(this.zipCodeInput, data.zipCode);
    await this.fillField(this.phoneNumberInput, data.phoneNumber);
    await this.fillField(this.ssnInput, data.ssn);
    await this.fillField(this.usernameInput, data.username);
    await this.fillField(this.passwordInput, data.password);
    await this.fillField(this.confirmPasswordInput, data.confirmPassword);
    await this.registerButton.click();
  }

  private async fillField(locator: Locator, value: string): Promise<void> {
    await locator.click();
    await locator.fill(value);
    await expect(locator).toHaveValue(value);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.registerButton).toBeVisible();
  }

  async expectSuccess(username?: string): Promise<void> {
    await expect(this.successMessage).toContainText("Welcome");
    if (username) {
      await expect(this.successMessage).toContainText(username);
    }
    await expect(this.logOutLink).toBeVisible();
  }

  async expectError(): Promise<void> {
    await expect(this.errorMessages.first()).toBeVisible();
  }

  async expectFieldError(fieldName: string): Promise<void> {
    const errorSpan = this.page.locator(`#${fieldName}\\.errors`);
    await expect(errorSpan).toBeVisible();
  }
}
