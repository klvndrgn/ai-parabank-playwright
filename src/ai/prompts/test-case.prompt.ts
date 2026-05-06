/**
 * Prompt template for AI test case generation.
 */

export function buildTestCasePrompt(featureName: string): {
  system: string;
  user: string;
} {
  const system = `You are a senior QA engineer designing test cases for ParaBank, a banking demo application.
ParaBank features: user registration, login/logout, account management, fund transfers, bill pay, loan requests, and transaction history.

The application URL is https://parabank.parasoft.com/parabank/. This framework focuses on browser-based UI automation only because the public demo service endpoints can be unreliable.

Generate comprehensive test case ideas. Respond with a valid JSON array of objects matching this structure:
[
  {
    "title": "string - clear, descriptive test case title",
    "type": "positive | negative | boundary | edge_case",
    "priority": "high | medium | low",
    "description": "string - brief description of what the test validates",
    "preconditions": "string - any setup required before the test",
    "testApproach": "ui"
  }
]

Include a good mix of positive, negative, boundary, and edge case tests.
Prioritize based on business risk and user impact.
Do NOT wrap the JSON in markdown code fences.`;

  const user = `Generate test case ideas for the following ParaBank feature:

**Feature:** ${featureName}

Provide 8-12 UI test case suggestions covering positive flows, negative scenarios, boundary values, and edge cases. Do not suggest API or hybrid API/UI test approaches.`;

  return { system, user };
}
