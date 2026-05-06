#!/usr/bin/env tsx
/**
 * AI Test Plan Generator CLI
 *
 * Usage:
 *   npm run ai:test-plan -- "Bill Pay feature"
 *   npm run ai:test-plan -- "Login and Authentication"
 */

import dotenv from 'dotenv';
dotenv.config();

import { isDeepSeekConfigured } from '../src/ai/deepseek-client.ts';
import { formatTestCasesTable, generateTestCases } from '../src/ai/test-case-generator.ts';

async function main(): Promise<void> {
  const featureName = process.argv.slice(2).join(' ').trim();

  console.log('AI Test Case Generator');
  console.log('ParaBank QA Automation Framework');
  console.log();

  if (!featureName) {
    console.error('Please provide a feature name.');
    console.error('Usage: npm run ai:test-plan -- "Bill Pay feature"');
    process.exit(1);
  }

  if (!isDeepSeekConfigured()) {
    console.log('DEEPSEEK_API_KEY is not configured. AI test case generation is skipped.');
    console.log('Set it in .env or as an environment variable to enable this command.');
    return;
  }

  console.log(`Feature: "${featureName}"\n`);

  const testCases = await generateTestCases(featureName);

  if (!testCases || testCases.length === 0) {
    console.error('Failed to generate test cases.');
    process.exit(1);
  }

  console.log(`Generated ${testCases.length} test case suggestions:\n`);
  console.log(formatTestCasesTable(testCases));

  console.log('\n--- Raw JSON ---');
  console.log(JSON.stringify(testCases, null, 2));
}

main().catch((error) => {
  console.error('Unexpected error:', error);
  process.exit(1);
});
