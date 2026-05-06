import type { RegistrationData } from '../pages/register.page.ts';
import type { PayeeData } from '../pages/bill-pay.page.ts';

/**
 * Random data generators for test isolation.
 *
 * Uses timestamp-based uniqueness to avoid collisions
 * across parallel test runs.
 */

/** Generate a unique suffix based on timestamp */
function uniqueSuffix(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/** Generate a random username */
export function randomUsername(): string {
  return `user_${uniqueSuffix()}`;
}

/** Generate a random SSN (format: XXX-XX-XXXX) */
export function randomSSN(): string {
  const part1 = String(Math.floor(Math.random() * 900) + 100);
  const part2 = String(Math.floor(Math.random() * 90) + 10);
  const part3 = String(Math.floor(Math.random() * 9000) + 1000);
  return `${part1}-${part2}-${part3}`;
}

/** Generate a random phone number (format: XXX-XXX-XXXX) */
export function randomPhoneNumber(): string {
  const area = String(Math.floor(Math.random() * 900) + 100);
  const mid = String(Math.floor(Math.random() * 900) + 100);
  const end = String(Math.floor(Math.random() * 9000) + 1000);
  return `${area}-${mid}-${end}`;
}

/** Generate a random dollar amount between min and max */
export function randomAmount(min: number = 1, max: number = 10000): string {
  const amount = (Math.random() * (max - min) + min).toFixed(2);
  return amount;
}

/** Generate a random zip code (5 digits) */
export function randomZipCode(): string {
  return String(Math.floor(Math.random() * 90000) + 10000);
}

/** Generate a complete random registration dataset */
export function randomRegistrationData(overrides?: Partial<RegistrationData>): RegistrationData {
  const password = `Pass_${uniqueSuffix()}`;
  return {
    firstName: `Test`,
    lastName: `User_${uniqueSuffix()}`,
    street: `${Math.floor(Math.random() * 9999) + 1} Test Street`,
    city: 'Testville',
    state: 'TX',
    zipCode: randomZipCode(),
    phoneNumber: randomPhoneNumber(),
    ssn: randomSSN(),
    username: randomUsername(),
    password,
    confirmPassword: password,
    ...overrides,
  };
}

/** Generate a random payee for bill payments */
export function randomPayee(overrides?: Partial<PayeeData>): PayeeData {
  const accountNumber = String(Math.floor(Math.random() * 90000) + 10000);
  return {
    name: `Payee_${uniqueSuffix()}`,
    street: `${Math.floor(Math.random() * 9999) + 1} Vendor Blvd`,
    city: 'Payville',
    state: 'CA',
    zipCode: randomZipCode(),
    phoneNumber: randomPhoneNumber(),
    accountNumber,
    verifyAccountNumber: accountNumber,
    ...overrides,
  };
}
