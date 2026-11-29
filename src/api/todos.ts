import { apiFetch } from './client';
import type { ApiTodo } from '../types/todo';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchTodos(limit = 10): Promise<ApiTodo[]> {
  return apiFetch<ApiTodo[]>(`${BASE_URL}/todos?_limit=${limit}`);
}
