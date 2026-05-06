import { z } from 'zod';

/**
 * Zod schema for validating AI-generated test data.
 *
 * Uses a flexible record type since different data types
 * have different fields. The isValid field is always required.
 */

export const TestDataItemSchema = z
  .object({
    isValid: z.boolean(),
  })
  .catchall(z.unknown());

export const TestDataArraySchema = z.array(TestDataItemSchema);

export type TestDataItem = z.infer<typeof TestDataItemSchema>;
