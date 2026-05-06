import { chatCompletion, isDeepSeekConfigured } from './deepseek-client.ts';
import { buildTestDataPrompt, type TestDataType } from './prompts/test-data.prompt.ts';
import { TestDataArraySchema, type TestDataItem } from './schemas/test-data.schema.ts';

/**
 * AI Test Data Generator — generates realistic test data using DeepSeek.
 */

/**
 * Generate test data of a specific type.
 * Returns null if AI is not configured.
 */
export async function generateTestData(
  dataType: TestDataType,
  count: number = 5,
): Promise<TestDataItem[] | null> {
  if (!isDeepSeekConfigured()) {
    console.log('⏭️  Skipping AI test data generation — DEEPSEEK_API_KEY not set');
    return null;
  }

  console.log(`🤖 Generating ${count} ${dataType} test data entries...`);

  const { system, user } = buildTestDataPrompt(dataType, count);
  const response = await chatCompletion(system, user, { temperature: 0.7 });

  if (!response) {
    console.error('❌ No response from DeepSeek');
    return null;
  }

  try {
    const parsed = JSON.parse(response);
    const validated = TestDataArraySchema.parse(parsed);
    return validated;
  } catch (error) {
    console.error('❌ Failed to parse AI test data response:', error);
    console.error('   Raw response:', response);
    return null;
  }
}

/**
 * Format test data for console output.
 */
export function formatTestData(data: TestDataItem[]): string {
  const valid = data.filter((d) => d.isValid);
  const invalid = data.filter((d) => !d.isValid);

  const lines: string[] = [
    `## AI-Generated Test Data\n`,
    `**Total:** ${data.length} entries (${valid.length} valid, ${invalid.length} invalid)\n`,
    `### Valid Data`,
    '```json',
    JSON.stringify(valid, null, 2),
    '```\n',
    `### Invalid Data (for negative testing)`,
    '```json',
    JSON.stringify(invalid, null, 2),
    '```',
  ];

  return lines.join('\n');
}
