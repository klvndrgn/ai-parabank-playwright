import * as fs from 'fs';
import * as path from 'path';
import { chatCompletion, isDeepSeekConfigured } from './deepseek-client.ts';
import { buildFailureAnalysisPrompt, type FailureContext } from './prompts/failure-analysis.prompt.ts';
import { FailureReportSchema, type FailureReport } from './schemas/failure-report.schema.ts';

/**
 * AI Failure Analyzer — sends test failure context to DeepSeek
 * and generates structured analysis reports.
 */

/**
 * Analyze a single test failure using DeepSeek AI.
 * Returns null if AI is not configured or analysis fails.
 */
export async function analyzeFailure(context: FailureContext): Promise<FailureReport | null> {
  if (!isDeepSeekConfigured()) {
    console.log('⏭️  Skipping AI failure analysis — DEEPSEEK_API_KEY not set');
    return null;
  }

  const { system, user } = buildFailureAnalysisPrompt(context);
  const response = await chatCompletion(system, user, { temperature: 0.2 });

  if (!response) {
    console.error('❌ No response from DeepSeek for failure analysis');
    return null;
  }

  try {
    const parsed = JSON.parse(response);
    const validated = FailureReportSchema.parse(parsed);
    return validated;
  } catch (error) {
    console.error('❌ Failed to parse AI failure analysis response:', error);
    console.error('   Raw response:', response);
    return null;
  }
}

/**
 * Generate a markdown report from a failure analysis.
 */
export function generateMarkdownReport(
  context: FailureContext,
  report: FailureReport,
): string {
  const timestamp = new Date().toISOString();

  return `## AI Failure Analysis — ${context.testTitle}

> Generated at ${timestamp} by DeepSeek AI

| Field | Value |
|-------|-------|
| **Test** | ${context.testTitle} |
| **File** | ${context.testFile} |
| **Last URL** | ${context.lastUrl || 'N/A'} |
| **Failure Type** | \`${report.failureType}\` |
| **Confidence** | **${report.confidence}** |

### Likely Cause
${report.likelyCause}

### Suggested Fix
${report.suggestedFix}

${report.additionalContext ? `### Additional Context\n${report.additionalContext}` : ''}

${report.relatedAreas.length > 0 ? `### Related Areas to Check\n${report.relatedAreas.map((area: string) => `- ${area}`).join('\n')}` : ''}

### Original Error
\`\`\`
${context.errorMessage}
\`\`\`

---
`;
}

/**
 * Save a failure report to the reports directory.
 */
export function saveReport(
  testTitle: string,
  markdownContent: string,
  outputDir: string = 'reports/ai-failure-reports',
): string {
  const sanitizedTitle = testTitle
    .replace(/[^a-zA-Z0-9]/g, '_')
    .replace(/_+/g, '_')
    .toLowerCase()
    .slice(0, 80);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${sanitizedTitle}_${timestamp}.md`;
  const filePath = path.join(outputDir, filename);

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(filePath, markdownContent, 'utf-8');

  console.log(`📄 AI failure report saved: ${filePath}`);
  return filePath;
}
