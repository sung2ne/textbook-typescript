import { User } from '../types';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidAge(age: unknown): boolean {
  return typeof age === 'number' && age >= 0 && age <= 150;
}

export function isValidUser(user: unknown): user is User {
  if (!user || typeof user !== 'object') return false;
  const u = user as Record<string, unknown>;
  return (
    typeof u.firstName === 'string' && u.firstName !== '' &&
    typeof u.lastName === 'string' && u.lastName !== '' &&
    typeof u.email === 'string' &&
    isValidEmail(u.email)
  );
}
