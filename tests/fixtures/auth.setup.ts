import fs from 'fs';
import { dirname } from 'path';
import { test as setup } from '@fixtures/test-fixtures';

const authFile = 'playwright/.auth/user.json';

function getTestCredentials(): { username: string; password: string } {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;

  if (!username || !password) {
    throw new Error('TEST_USERNAME and TEST_PASSWORD must be set in .env to create auth storage state.');
  }

  return { username, password };
}

// Inject the existing storage state if it exists
setup.use({ storageState: fs.existsSync(authFile) ? authFile : undefined });

setup('create authenticated storage state', async ({ page, loginPage }) => {
  // Navigate to a page that requires authentication
  await page.goto('/parabank/overview.htm');

  // Check if the session is still valid (Accounts Overview link is visible when logged in)
  const isAlreadyLoggedIn = await page.getByRole('link', { name: 'Accounts Overview' }).isVisible();
  
  if (isAlreadyLoggedIn) {
    console.log('Auth session is still valid. Skipping login step.');
    return;
  }

  console.log('Auth session invalid or missing. Performing login...');
  const { username, password } = getTestCredentials();

  await loginPage.goto();
  await loginPage.expectLoginFormVisible();
  await loginPage.login(username, password);
  await loginPage.expectLoggedIn();

  // Save the new state
  if (!fs.existsSync(dirname(authFile))) {
    fs.mkdirSync(dirname(authFile), { recursive: true });
  }
  await page.context().storageState({ path: authFile });
});
