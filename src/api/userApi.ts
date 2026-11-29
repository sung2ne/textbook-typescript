import { User, ApiResponse } from '../types';
import { isValidUser } from '../utils/validators';

export async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`https://api.example.com/users/${id}`);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json() as User;
  return data;
}

export async function createUser(userData: unknown): Promise<ApiResponse<User>> {
  if (!isValidUser(userData)) {
    throw new Error('Invalid user data');
  }
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await response.json() as ApiResponse<User>;
  return data;
}
