import { Page } from '@playwright/test';

/**
 * Custom wait utilities for ParaBank's AJAX-heavy forms.
 *
 * ParaBank uses server-side rendering with occasional AJAX calls,
 * so these helpers handle common waiting scenarios.
 */

/** Wait for the page to reach network idle state */
export async function waitForAjax(page: Page, timeout: number = 10_000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/** Wait for navigation to a specific URL pattern */
export async function waitForNavigation(
  page: Page,
  urlPattern: string | RegExp,
  timeout: number = 15_000,
): Promise<void> {
  await page.waitForURL(urlPattern, { timeout });
}

/** Wait for an element to appear and stabilize (no layout shifts) */
export async function waitForStableElement(
  page: Page,
  selector: string,
  timeout: number = 10_000,
): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });
  // Small extra wait for AJAX content to settle
  await page.waitForTimeout(300);
}

/**
 * Wait for a ParaBank form submission to complete.
 * Watches for network activity to finish after a click.
 */
export async function waitForFormSubmission(
  page: Page,
  timeout: number = 15_000,
): Promise<void> {
  await page.waitForLoadState('domcontentloaded', { timeout });
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Retry an action with exponential backoff.
 * Useful for flaky ParaBank interactions.
 */
export async function retryAction<T>(
  action: () => Promise<T>,
  maxRetries: number = 3,
  baseDelayMs: number = 1000,
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await action();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxRetries - 1) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}
