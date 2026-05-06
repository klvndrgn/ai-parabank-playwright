import { test } from "@fixtures/test-fixtures";

function getTestCredentials(): { username: string; password: string } {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;

  if (!username || !password) {
    throw new Error(
      "TEST_USERNAME and TEST_PASSWORD must be set in .env to run login tests.",
    );
  }

  return { username, password };
}

test.describe("Login", () => {
  test("should login successfully with valid credentials", async ({
    loginPage,
  }) => {
    const { username, password } = getTestCredentials();

    await loginPage.goto();
    await loginPage.expectLoginFormVisible();
    await loginPage.login(username, password);
    await loginPage.expectLoggedIn();
  });

  test("should show an error for empty credentials", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.logoutIfLoggedIn();
    await loginPage.expectLoginFormVisible();
    await loginPage.submitLogin();
    await loginPage.expectError();
  });

  test("should show an error for invalid credentials", async ({
    loginPage,
  }) => {
    const invalidUsername = `invalid_${Date.now()}`;

    await loginPage.goto();
    await loginPage.logoutIfLoggedIn();
    await loginPage.expectLoginFormVisible();
    await loginPage.login(invalidUsername, "wrong_password");
    await loginPage.expectInvalidCredentialsError();
  });
});
