import { test } from '@fixtures/test-fixtures';

test.describe('Open Account', () => {
  test('should open a new savings account', async ({
    openAccountPage,
    accountDetailsPage,
  }) => {
    await openAccountPage.goto();
    await openAccountPage.expectLoaded();
    await openAccountPage.openSavingsAccount();
    await openAccountPage.expectSuccess();

    const newAccountId = await openAccountPage.getNewAccountId();
    await openAccountPage.clickNewAccount();

    await accountDetailsPage.expectLoaded();
    await accountDetailsPage.expectAccountId(newAccountId);
  });
});
