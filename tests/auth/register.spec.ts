import { test } from "@fixtures/test-fixtures";
import { randomRegistrationData } from "@helpers/random-data";

test.describe("Registration", () => {
  test("should register a new account successfully", async ({
    registerPage,
  }) => {
    const customer = randomRegistrationData();

    await registerPage.goto();
    await registerPage.expectLoaded();
    await registerPage.register(customer);

    await registerPage.expectSuccess(customer.username);
  });
});
