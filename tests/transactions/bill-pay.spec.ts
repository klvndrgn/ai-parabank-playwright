import { test, expect } from "@fixtures/test-fixtures";
import { randomPayee, randomAmount } from "@helpers/random-data";

test.describe("Bill Pay", () => {
  test.beforeEach(async ({ billPayPage }) => {
    await billPayPage.goto();
    await billPayPage.expectLoaded();
  });

  // ─────────────────────────────────────────────
  //  1. Page Structure
  // ─────────────────────────────────────────────

  test("should display the bill pay form", async ({ billPayPage }) => {
    await expect(billPayPage.payeeNameInput).toBeVisible();
    await expect(billPayPage.streetInput).toBeVisible();
    await expect(billPayPage.cityInput).toBeVisible();
    await expect(billPayPage.stateInput).toBeVisible();
    await expect(billPayPage.zipCodeInput).toBeVisible();
    await expect(billPayPage.phoneNumberInput).toBeVisible();
    await expect(billPayPage.accountNumberInput).toBeVisible();
    await expect(billPayPage.verifyAccountNumberInput).toBeVisible();
    await expect(billPayPage.amountInput).toBeVisible();
    await expect(billPayPage.fromAccountSelect).toBeVisible();
    await expect(billPayPage.sendPaymentButton).toBeVisible();
  });

  // ─────────────────────────────────────────────
  //  2. Successful Payment
  // ─────────────────────────────────────────────

  test("should complete bill payment with valid data", async ({
    accountsPage,
    billPayPage,
  }) => {
    const payee = randomPayee();
    const amount = randomAmount(1, 100);

    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await billPayPage.goto();
    await billPayPage.payBill(payee, amount, fromAccountId);

    await billPayPage.expectSuccess(payee.name, amount);
  });

  // ─────────────────────────────────────────────
  //  3. Validation — required fields
  // ─────────────────────────────────────────────

  test("should show errors when submitting empty form", async ({
    billPayPage,
  }) => {
    await billPayPage.sendPaymentButton.click();
    await billPayPage.expectError();
  });

  test("should show error when payee name is missing", async ({
    accountsPage,
    billPayPage,
  }) => {
    const payee = randomPayee({ name: "" });

    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await billPayPage.goto();
    await billPayPage.payBill(payee, randomAmount(), fromAccountId);

    await billPayPage.expectError();
  });

  test("should show error when amount is missing", async ({
    accountsPage,
    billPayPage,
  }) => {
    const payee = randomPayee();

    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await billPayPage.goto();
    await billPayPage.payBill(payee, "", fromAccountId);

    await billPayPage.expectAmountEmptyError();
  });

  // ─────────────────────────────────────────────
  //  4. Validation — account number mismatch
  // ─────────────────────────────────────────────

  test("should show error when account numbers do not match", async ({
    accountsPage,
    billPayPage,
  }) => {
    const payee = randomPayee({ verifyAccountNumber: "0000" });

    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await billPayPage.goto();
    await billPayPage.payBill(payee, randomAmount(), fromAccountId);

    await billPayPage.expectAccountMismatchError();
  });
});
