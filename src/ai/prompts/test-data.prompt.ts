/**
 * Prompt template for AI test data generation.
 */

export type TestDataType =
  | 'registration'
  | 'payee'
  | 'transfer'
  | 'loan'
  | 'address'
  | 'credentials'
  | 'boundary';

export function buildTestDataPrompt(
  dataType: TestDataType,
  count: number = 5,
): {
  system: string;
  user: string;
} {
  const system = `You are a test data generation specialist for banking applications.
Generate realistic but clearly fake test data suitable for automated testing of ParaBank (a banking demo app).

Rules:
- Data must be realistic but obviously fake (no real PII)
- Include both valid and invalid data where appropriate
- Use diverse values (different states, zip codes, etc.)
- For boundary testing, include edge cases

Respond with a valid JSON array of objects. Do NOT wrap the JSON in markdown code fences.
Each object should have an "isValid" boolean field indicating if the data represents a valid or invalid test case.`;

  const dataSchemas: Record<TestDataType, string> = {
    registration: `Generate registration form data with fields: firstName, lastName, street, city, state, zipCode, phoneNumber, ssn, username, password, confirmPassword, isValid`,
    payee: `Generate bill pay payee data with fields: name, street, city, state, zipCode, phoneNumber, accountNumber, verifyAccountNumber, isValid`,
    transfer: `Generate fund transfer data with fields: amount (as string), description, isValid. Include boundary values like 0, negative, very large, decimal precision.`,
    loan: `Generate loan request data with fields: loanAmount, downPayment, isValid. Include realistic and edge case values.`,
    address: `Generate address data with fields: street, city, state, zipCode, isValid. Include valid US addresses and invalid formats.`,
    credentials: `Generate login credential data with fields: username, password, isValid. Include valid formats and common invalid patterns (empty, too short, special chars).`,
    boundary: `Generate boundary value data with fields: fieldName, value, expectedBehavior ("accept" or "reject"), description, isValid`,
  };

  const user = `Generate ${count} test data entries of type: ${dataType}

${dataSchemas[dataType]}

Ensure a mix of valid and invalid data for comprehensive testing.`;

  return { system, user };
}
