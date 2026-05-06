import { z } from 'zod';

/**
 * Zod schema for validating AI failure analysis responses.
 */

export const FailureReportSchema = z.object({
  likelyCause: z.string().min(1),
  failureType: z.enum([
    'automation_issue',
    'application_bug',
    'test_data_issue',
    'environment_issue',
    'flaky_test',
  ]),
  suggestedFix: z.string().min(1),
  confidence: z.enum(['high', 'medium', 'low']),
  additionalContext: z.string().optional().default(''),
  relatedAreas: z.array(z.string()).optional().default([]),
});

export type FailureReport = z.infer<typeof FailureReportSchema>;
