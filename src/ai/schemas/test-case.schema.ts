import { z } from 'zod';

/**
 * Zod schema for validating AI test case suggestions.
 */

export const TestCaseSchema = z.object({
  title: z.string().min(1),
  type: z.enum(['positive', 'negative', 'boundary', 'edge_case']),
  priority: z.enum(['high', 'medium', 'low']),
  description: z.string().min(1),
  preconditions: z.string().optional().default('None'),
  testApproach: z.literal('ui').optional().default('ui'),
});

export const TestCaseArraySchema = z.array(TestCaseSchema);

export type TestCase = z.infer<typeof TestCaseSchema>;
