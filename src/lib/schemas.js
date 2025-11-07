// src/lib/schemas.js
import { z } from 'zod';

export const UserSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  initialBalance: z.preprocess(
    (v) => (typeof v === 'string' ? Number(v) : v),
    z.number().nonnegative('Initial balance must be ≥ 0')
  ),
});

export const TransactionSchema = z.object({
  id: z.number().int().positive().optional(), // assigned on write
  type: z.enum(['income', 'expense']),
  category: z.string().trim().min(1, 'Category is required'),
  amount: z.preprocess(
    (v) => (typeof v === 'string' ? Number(v) : v),
    z.number().positive('Amount must be > 0')
  ),
});

export const AppStateSchema = z.object({
  user: UserSchema,
  transactions: z.array(TransactionSchema),
});

export const parseAppState = (data) => AppStateSchema.parse(data);
export const parseUser = (data) => UserSchema.parse(data);
export const parseTransaction = (data) => TransactionSchema.parse(data);
