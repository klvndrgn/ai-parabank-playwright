import { test, expect } from "@fixtures/test-fixtures";
import { randomAmount } from "@helpers/random-data";

test.describe("Transfer Funds", () => {
  test.beforeEach(async ({ transferFundsPage }) => {
    await transferFundsPage.goto();
    await transferFundsPage.expectLoaded();
  });

  // ─────────────────────────────────────────────
  //  1. Page Structure
  // ─────────────────────────────────────────────

  test("should display the transfer funds form", async ({
    transferFundsPage,
  }) => {
    await expect(transferFundsPage.amountInput).toBeVisible();
    await expect(transferFundsPage.fromAccountSelect).toBeVisible();
    await expect(transferFundsPage.toAccountSelect).toBeVisible();
    await expect(transferFundsPage.transferButton).toBeVisible();
  });

  test("should populate from and to account dropdowns", async ({
    transferFundsPage,
  }) => {
    // Both selects should have at least one option available
    const fromOptions = transferFundsPage.fromAccountSelect.locator("option");
    const toOptions = transferFundsPage.toAccountSelect.locator("option");
    await expect(fromOptions).not.toHaveCount(0);
    await expect(toOptions).not.toHaveCount(0);
  });

  // ─────────────────────────────────────────────
  //  2. Successful Transfer
  // ─────────────────────────────────────────────

  test("should complete transfer between accounts", async ({
    accountsPage,
    transferFundsPage,
  }) => {
    await accountsPage.goto();
    const accountIds = await accountsPage.getAccountIds();

    const fromId = accountIds[0];
    // Use second account if available, otherwise transfer to same account
    const toId = accountIds[1] ?? accountIds[0];

    const amount = randomAmount(1, 50);

    await transferFundsPage.goto();
    await transferFundsPage.transfer(amount, fromId, toId);
    await transferFundsPage.expectSuccess(amount);
  });

  test("should show from and to account IDs in success result", async ({
    accountsPage,
    transferFundsPage,
  }) => {
    await accountsPage.goto();
    const accountIds = await accountsPage.getAccountIds();

    const fromId = accountIds[0];
    const toId = accountIds[1] ?? accountIds[0];

    await transferFundsPage.goto();
    await transferFundsPage.transfer(randomAmount(1, 50), fromId, toId);

    await expect(transferFundsPage.fromAccountResult).toHaveText(fromId);
    await expect(transferFundsPage.toAccountResult).toHaveText(toId);
  });

  // ─────────────────────────────────────────────
  //  3. Validation
  // ─────────────────────────────────────────────

  test("should show error when amount is empty", async ({
    transferFundsPage,
  }) => {
    await transferFundsPage.transfer("");
    await transferFundsPage.expectError();
  });

  test("should show error when amount is zero", async ({
    transferFundsPage,
  }) => {
    await transferFundsPage.transfer("0");
    await transferFundsPage.expectError();
  });

  test("should show error when amount is negative", async ({
    transferFundsPage,
  }) => {
    await transferFundsPage.transfer("-50");
    await transferFundsPage.expectError();
  });
});
