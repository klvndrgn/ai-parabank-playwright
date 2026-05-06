import { test, expect } from "@fixtures/test-fixtures";

test.describe("Request Loan", () => {
  test.beforeEach(async ({ requestLoanPage }) => {
    await requestLoanPage.goto();
    await requestLoanPage.expectLoaded();
  });

  // ─────────────────────────────────────────────
  //  1. Page Structure
  // ─────────────────────────────────────────────

  test("should display the loan request form", async ({ requestLoanPage }) => {
    await expect(requestLoanPage.loanAmountInput).toBeVisible();
    await expect(requestLoanPage.downPaymentInput).toBeVisible();
    await expect(requestLoanPage.fromAccountSelect).toBeVisible();
    await expect(requestLoanPage.applyButton).toBeVisible();
  });

  test("should populate from account dropdown", async ({ requestLoanPage }) => {
    const fromOptions = requestLoanPage.fromAccountSelect.locator("option");
    await expect(fromOptions).not.toHaveCount(0);
  });

  // ─────────────────────────────────────────────
  //  2. Approved Loan
  // ─────────────────────────────────────────────

  test("should approve loan with valid amount and down payment", async ({
    accountsPage,
    requestLoanPage,
  }) => {
    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await requestLoanPage.goto();
    await requestLoanPage.requestLoan("50", "25", fromAccountId);

    await requestLoanPage.expectApproved();
  });

  test("should display new account ID after loan approval", async ({
    accountsPage,
    requestLoanPage,
  }) => {
    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await requestLoanPage.goto();
    await requestLoanPage.requestLoan("50", "25", fromAccountId);

    await requestLoanPage.expectApproved();
    await expect(requestLoanPage.newAccountId).toBeVisible();

    // New account ID should be a non-empty number
    const newId = await requestLoanPage.newAccountId.textContent();
    expect(newId?.trim()).toMatch(/^\d+$/);
  });

  test("should link to new account after approval", async ({
    page,
    accountsPage,
    requestLoanPage,
  }) => {
    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await requestLoanPage.goto();
    await requestLoanPage.requestLoan("50", "25", fromAccountId);

    await requestLoanPage.expectApproved();

    // Clicking the new account ID link should navigate to account activity
    await requestLoanPage.newAccountId.click();
    await expect(page).toHaveURL(/activity\.htm/);
  });

  // ─────────────────────────────────────────────
  //  3. Denied Loan
  // ─────────────────────────────────────────────

  test("should deny loan when down payment is too low", async ({
    accountsPage,
    requestLoanPage,
  }) => {
    await accountsPage.goto();
    const fromAccountId = await accountsPage.getFirstAccountId();

    await requestLoanPage.goto();
    // Request an extremely large loan with a minimal down payment to trigger denial
    await requestLoanPage.requestLoan("50", "1", fromAccountId);

    await requestLoanPage.expectLoanError();
  });

  // ─────────────────────────────────────────────
  //  4. Validation
  // ─────────────────────────────────────────────

  test("should show error when loan amount is empty", async ({
    requestLoanPage,
  }) => {
    await requestLoanPage.applyButton.click();
    await requestLoanPage.expectError();
  });

  test("should show error when down payment is empty", async ({
    requestLoanPage,
  }) => {
    await requestLoanPage.loanAmountInput.fill("50");
    await requestLoanPage.applyButton.click();
    await requestLoanPage.expectError();
  });
});
