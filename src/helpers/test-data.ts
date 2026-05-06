import type { RegistrationData } from "../pages/register.page.ts";
import type { PayeeData } from "../pages/bill-pay.page.ts";

/**
 * Static test data constants for ParaBank tests.
 *
 * These are predictable, reusable values for common scenarios.
 * For random/unique values, use random-data.ts instead.
 */

// ── Test Users ──

export const TEST_USERS = {
  default: {
    username: "testuser",
    password: "Test@1234",
  },
  invalid: {
    username: "nonexistent_user",
    password: "wrong_password",
  },
  empty: {
    username: "",
    password: "",
  },
} as const;

// ── Registration Data ──

export const REGISTRATION_DATA: RegistrationData = {
  firstName: "John",
  lastName: "Doe",
  street: "123 Main Street",
  city: "New York",
  state: "NY",
  zipCode: "10001",
  phoneNumber: "212-555-1234",
  ssn: "123-45-6789",
  username: "testuser",
  password: "Test@1234",
  confirmPassword: "Test@1234",
};

// ── Bill Pay Payees ──

export const PAYEE_DATA: PayeeData = {
  name: "Acme Electric Company",
  street: "456 Power Ave",
  city: "Los Angeles",
  state: "CA",
  zipCode: "90001",
  phoneNumber: "310-555-9876",
  accountNumber: "12345",
  verifyAccountNumber: "12345",
};

// ── Transfer Amounts ──

export const TRANSFER_AMOUNTS = {
  valid: "100",
  small: "0.01",
  large: "5000",
  zero: "0",
  negative: "-100",
  decimal: "99.99",
  empty: "",
} as const;

// ── Loan Data ──

export const LOAN_DATA = {
  valid: {
    amount: "1000",
    downPayment: "100",
  },
  highAmount: {
    amount: "999999",
    downPayment: "100",
  },
  noDownPayment: {
    amount: "1000",
    downPayment: "0",
  },
} as const;

// ── Account Types ──

export const ACCOUNT_TYPES = {
  CHECKING: "CHECKING" as const,
  SAVINGS: "SAVINGS" as const,
};
