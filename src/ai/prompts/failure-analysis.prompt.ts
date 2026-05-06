/**
 * Prompt template for AI failure analysis.
 */

export interface FailureContext {
  testTitle: string;
  testFile: string;
  errorMessage: string;
  stackTrace: string;
  screenshotPath?: string;
  tracePath?: string;
  lastUrl?: string;
  consoleErrors?: string[];
  networkErrors?: string[];
}

export function buildFailureAnalysisPrompt(context: FailureContext): {
  system: string;
  user: string;
} {
  const system = `You are an expert QA automation engineer specializing in Playwright and TypeScript.
Your job is to analyze test failures from a Playwright automation framework that tests ParaBank (a banking demo application).

You must respond with a valid JSON object matching this exact structure:
{
  "likelyCause": "string - brief description of the most probable root cause",
  "failureType": "automation_issue | application_bug | test_data_issue | environment_issue | flaky_test",
  "suggestedFix": "string - specific, actionable fix suggestion with code if applicable",
  "confidence": "high | medium | low",
  "additionalContext": "string - any extra analysis or notes",
  "relatedAreas": ["string array of related page objects or test areas to check"]
}

Be specific and actionable. Reference Playwright best practices. Do NOT wrap the JSON in markdown code fences.`;

  const user = `Analyze this Playwright test failure:

**Test:** ${context.testTitle}
**File:** ${context.testFile}
**Last URL:** ${context.lastUrl || 'N/A'}

**Error Message:**
${context.errorMessage}

**Stack Trace:**
${context.stackTrace}

${context.consoleErrors?.length ? `**Console Errors:**\n${context.consoleErrors.join('\n')}` : ''}

${context.networkErrors?.length ? `**Network Errors:**\n${context.networkErrors.join('\n')}` : ''}

${context.screenshotPath ? `**Screenshot:** ${context.screenshotPath}` : ''}
${context.tracePath ? `**Trace:** ${context.tracePath}` : ''}

Provide your analysis as a JSON object.`;

  return { system, user };
}
