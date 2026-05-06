import { test, expect } from "@fixtures/test-fixtures";

test.describe("Account Activity", () => {
  let firstAccountId: string;

  test.beforeEach(async ({ accountsPage }) => {
    await accountsPage.goto();
    await accountsPage.expectLoaded();
    firstAccountId = await accountsPage.getFirstAccountId();
  });

  // ─────────────────────────────────────────────
  //  1. Page Structure
  // ─────────────────────────────────────────────

  test("should display account details page after clicking account link", async ({
    accountsPage,
    accountDetailsPage,
  }) => {
    await accountsPage.clickAccount(firstAccountId);

    await accountDetailsPage.expectLoaded();
    await accountDetailsPage.expectAccountId(firstAccountId);

    await expect(accountDetailsPage.accountType).toBeVisible();
    await expect(accountDetailsPage.balance).toBeVisible();
    await expect(accountDetailsPage.availableBalance).toBeVisible();
  });

  test("should show the activity filter controls", async ({
    accountDetailsPage,
  }) => {
    await accountDetailsPage.goto(firstAccountId);
    await accountDetailsPage.expectLoaded();

    await expect(accountDetailsPage.activityPeriodSelect).toBeVisible();
    await expect(accountDetailsPage.transactionTypeSelect).toBeVisible();
    await expect(accountDetailsPage.goButton).toBeVisible();
  });

  test("should display transaction table headers", async ({
    page,
    accountDetailsPage,
  }) => {
    await accountDetailsPage.goto(firstAccountId);
    await accountDetailsPage.expectLoaded();
    await accountDetailsPage.clickGo();
    await accountDetailsPage.expectTableHeadersVisible();
  });

  // ─────────────────────────────────────────────
  //  2. Default Filter (All Period / All Types)
  // ─────────────────────────────────────────────

  test("should show transactions using default All filter", async ({
    accountDetailsPage,
  }) => {
    await accountDetailsPage.goto(firstAccountId);
    await accountDetailsPage.expectLoaded();

    await accountDetailsPage.clickGo();

    const tableVisible = await accountDetailsPage.transactionTable.isVisible();
    const noTxVisible =
      await accountDetailsPage.noTransactionsMessage.isVisible();
    expect(tableVisible || noTxVisible).toBe(true);
  });

  // ─────────────────────────────────────────────
  //  3. Transaction Row Detail (drill-down)
  // ─────────────────────────────────────────────

  test("should navigate to transaction detail when clicking a transaction", async ({
    page,
    accountDetailsPage,
  }) => {
    await accountDetailsPage.goto(firstAccountId);
    await accountDetailsPage.expectLoaded();

    await accountDetailsPage.filterActivity("All", "All");

    const tableVisible = await accountDetailsPage.transactionTable.isVisible();
    if (!tableVisible) {
      test.skip();
      return;
    }

    const firstTxLink = page
      .locator("#transactionTable tbody tr td:nth-child(2) a")
      .first();
    await expect(firstTxLink).toBeVisible();
    await firstTxLink.click();

    await expect(page).toHaveURL(/transaction\.htm/);
    await expect(
      page.getByRole("heading", { name: "Transaction Details" }),
    ).toBeVisible();
  });

  // ─────────────────────────────────────────────
  //  5. Direct URL Access
  // ─────────────────────────────────────────────

  test("should load account activity page via direct URL navigation", async ({
    page,
    accountDetailsPage,
  }) => {
    await accountDetailsPage.goto(firstAccountId);
    await accountDetailsPage.expectLoaded();
    await accountDetailsPage.expectAccountId(firstAccountId);
    expect(page.url()).toContain(`activity.htm?id=${firstAccountId}`);
  });
});
