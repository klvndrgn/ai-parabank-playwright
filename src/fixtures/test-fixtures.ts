import { test as base } from "@playwright/test";
import { AccountDetailsPage } from "../pages/account-details.page.ts";
import { AccountsPage } from "../pages/accounts.page.ts";
import { BillPayPage } from "../pages/bill-pay.page.ts";
import { LoginPage } from "../pages/login.page.ts";
import { OpenAccountPage } from "../pages/open-account.page.ts";
import { RegisterPage } from "../pages/register.page.ts";
import { RequestLoanPage } from "../pages/request-loan.page.ts";
import { TransferFundsPage } from "../pages/transfer-funds.page.ts";

type CustomFixtures = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  accountsPage: AccountsPage;
  accountDetailsPage: AccountDetailsPage;
  transferFundsPage: TransferFundsPage;
  billPayPage: BillPayPage;
  requestLoanPage: RequestLoanPage;
  openAccountPage: OpenAccountPage;
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  accountsPage: async ({ page }, use) => {
    await use(new AccountsPage(page));
  },

  accountDetailsPage: async ({ page }, use) => {
    await use(new AccountDetailsPage(page));
  },

  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },

  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },

  requestLoanPage: async ({ page }, use) => {
    await use(new RequestLoanPage(page));
  },

  openAccountPage: async ({ page }, use) => {
    await use(new OpenAccountPage(page));
  },
});

export { expect } from "@playwright/test";
