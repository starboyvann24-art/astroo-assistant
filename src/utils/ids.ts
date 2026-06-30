import { nanoid } from 'nanoid';

export function createBusinessId(prefix: string): string {
  return `${prefix}_${nanoid(10)}`.toUpperCase();
}