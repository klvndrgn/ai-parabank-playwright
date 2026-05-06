import { chatCompletion, isDeepSeekConfigured } from './deepseek-client.ts';
import { buildTestCasePrompt } from './prompts/test-case.prompt.ts';
import { TestCaseArraySchema, type TestCase } from './schemas/test-case.schema.ts';

/**
 * AI Test Case Generator — generates test case ideas using DeepSeek.
 */

/**
 * Generate test case suggestions for a given feature.
 * Returns null if AI is not configured.
 */
export async function generateTestCases(featureName: string): Promise<TestCase[] | null> {
  if (!isDeepSeekConfigured()) {
    console.log('⏭️  Skipping AI test case generation — DEEPSEEK_API_KEY not set');
    return null;
  }

  console.log(`🤖 Generating test case ideas for: "${featureName}"...`);

  const { system, user } = buildTestCasePrompt(featureName);
  const response = await chatCompletion(system, user, { temperature: 0.5 });

  if (!response) {
    console.error('❌ No response from DeepSeek');
    return null;
  }

  try {
    const parsed = JSON.parse(response);
    const validated = TestCaseArraySchema.parse(parsed);
    return validated;
  } catch (error) {
    console.error('❌ Failed to parse AI test case response:', error);
    console.error('   Raw response:', response);
    return null;
  }
}

/**
 * Format test cases into a readable table for console output.
 */
export function formatTestCasesTable(testCases: TestCase[]): string {
  const header = `| # | Title | Type | Priority | Approach |`;
  const separator = `|---|-------|------|----------|----------|`;

  const rows = testCases.map((tc, i) =>
    `| ${i + 1} | ${tc.title} | ${tc.type} | ${tc.priority} | ${tc.testApproach} |`,
  );

  const details = testCases.map((tc, i) =>
    `### ${i + 1}. ${tc.title}\n- **Type:** ${tc.type} | **Priority:** ${tc.priority} | **Approach:** ${tc.testApproach}\n- **Description:** ${tc.description}\n- **Preconditions:** ${tc.preconditions}\n`,
  );

  return [
    `## AI-Generated Test Cases\n`,
    header,
    separator,
    ...rows,
    `\n---\n`,
    `## Detailed Descriptions\n`,
    ...details,
  ].join('\n');
}
