#!/usr/bin/env tsx
/**
 * AI Test Data Generator CLI
 *
 * Usage:
 *   npm run ai:test-data -- --type=registration --count=5
 *   npm run ai:test-data -- --type=payee
 *   npm run ai:test-data -- --type=boundary --count=10
 */

import dotenv from 'dotenv';
dotenv.config();

import { isDeepSeekConfigured } from '../src/ai/deepseek-client.ts';
import { formatTestData, generateTestData } from '../src/ai/test-data-generator.ts';
import type { TestDataType } from '../src/ai/prompts/test-data.prompt.ts';

const VALID_TYPES: TestDataType[] = [
  'registration',
  'payee',
  'transfer',
  'loan',
  'address',
  'credentials',
  'boundary',
];

function parseArgs(): { type: TestDataType; count: number } {
  const args = process.argv.slice(2);
  let type: TestDataType = 'registration';
  let count = 5;

  for (const arg of args) {
    if (arg.startsWith('--type=')) {
      const value = arg.split('=')[1] as TestDataType;
      if (!VALID_TYPES.includes(value)) {
        console.error(`Invalid type: ${value}`);
        console.error(`Valid types: ${VALID_TYPES.join(', ')}`);
        process.exit(1);
      }
      type = value;
    } else if (arg.startsWith('--count=')) {
      count = Number.parseInt(arg.split('=')[1], 10);
      if (Number.isNaN(count) || count < 1 || count > 20) {
        console.error('Count must be between 1 and 20');
        process.exit(1);
      }
    }
  }

  return { type, count };
}

async function main(): Promise<void> {
  console.log('AI Test Data Generator');
  console.log('ParaBank QA Automation Framework');
  console.log();

  if (!isDeepSeekConfigured()) {
    console.log('DEEPSEEK_API_KEY is not configured. AI test data generation is skipped.');
    console.log('Set it in .env or as an environment variable to enable this command.');
    return;
  }

  const { type, count } = parseArgs();
  console.log(`Data type: ${type} | Count: ${count}\n`);

  const data = await generateTestData(type, count);

  if (!data || data.length === 0) {
    console.error('Failed to generate test data.');
    process.exit(1);
  }

  console.log(`Generated ${data.length} test data entries:\n`);
  console.log(formatTestData(data));
}

main().catch((error) => {
  console.error('Unexpected error:', error);
  process.exit(1);
});
