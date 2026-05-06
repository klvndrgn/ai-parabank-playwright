#!/usr/bin/env tsx
/**
 * AI Failure Analyzer CLI
 *
 * Usage:
 *   npm run ai:analyze
 *   npm run ai:analyze -- --results-dir=custom/path
 */

import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
dotenv.config();

import { isDeepSeekConfigured } from '../src/ai/deepseek-client.ts';
import { analyzeFailure, generateMarkdownReport, saveReport } from '../src/ai/failure-analyzer.ts';
import type { FailureContext } from '../src/ai/prompts/failure-analysis.prompt.ts';

function parseArgs(): { resultsDir: string } {
  const args = process.argv.slice(2);
  let resultsDir = 'test-results';

  for (const arg of args) {
    if (arg.startsWith('--results-dir=')) {
      resultsDir = arg.split('=')[1];
    }
  }

  return { resultsDir };
}

function findFailures(resultsDir: string): FailureContext[] {
  const failures: FailureContext[] = [];

  if (!fs.existsSync(resultsDir)) {
    console.log(`No results directory found at: ${resultsDir}`);
    return failures;
  }

  const entries = fs.readdirSync(resultsDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const testDir = path.join(resultsDir, entry.name);
    const files = fs.readdirSync(testDir);
    const screenshotFile = files.find((file) => file.endsWith('.png'));
    const traceFile = files.find((file) => file.endsWith('.zip'));

    if (!screenshotFile && !traceFile) continue;

    failures.push({
      testTitle: entry.name.replace(/-chromium$/i, '').replace(/-/g, ' '),
      testFile: entry.name,
      errorMessage: 'Error details from test-results. Check trace for full details.',
      stackTrace: 'See trace file for full stack trace.',
      screenshotPath: screenshotFile ? path.join(testDir, screenshotFile) : undefined,
      tracePath: traceFile ? path.join(testDir, traceFile) : undefined,
      lastUrl: 'Check trace for last URL.',
    });
  }

  return failures;
}

async function main(): Promise<void> {
  console.log('AI Failure Analyzer');
  console.log('ParaBank QA Automation Framework');
  console.log();

  const { resultsDir } = parseArgs();
  console.log(`Scanning results directory: ${resultsDir}\n`);

  const failures = findFailures(resultsDir);

  if (failures.length === 0) {
    console.log('No failures found.');
    return;
  }

  if (!isDeepSeekConfigured()) {
    console.log(`Found ${failures.length} failure artifact(s), but DEEPSEEK_API_KEY is not configured.`);
    console.log('AI failure analysis is skipped. Set the key in .env or CI secrets to enable reports.');
    return;
  }

  console.log(`Found ${failures.length} failure(s). Analyzing...\n`);

  let reportsGenerated = 0;

  for (const failure of failures) {
    console.log(`Analyzing: ${failure.testTitle}`);

    const report = await analyzeFailure(failure);

    if (report) {
      const markdown = generateMarkdownReport(failure, report);
      saveReport(failure.testTitle, markdown);
      reportsGenerated++;

      console.log(`  Likely cause: ${report.likelyCause}`);
      console.log(`  Type: ${report.failureType}`);
      console.log(`  Confidence: ${report.confidence}`);
      console.log(`  Fix: ${report.suggestedFix}`);
    } else {
      console.log('  Could not analyze this failure.');
    }
  }

  console.log(`\nSummary: ${reportsGenerated}/${failures.length} failures analyzed`);
  console.log('Reports saved to: reports/ai-failure-reports/');
}

main().catch((error) => {
  console.error('Unexpected error:', error);
  process.exit(1);
});
