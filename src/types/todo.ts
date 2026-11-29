export type TodoStatus = 'all' | 'active' | 'completed';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface TodoState {
  todos: Todo[];
  filter: TodoStatus;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number }
  | { type: 'SET_FILTER'; payload: TodoStatus }
  | { type: 'SET_TODOS'; payload: Todo[] };

// API 응답 타입 (JSONPlaceholder)
export interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// API 응답을 내부 Todo로 변환
export function apiTodoToTodo(apiTodo: ApiTodo): Todo {
  return {
    id: apiTodo.id,
    text: apiTodo.title,
    completed: apiTodo.completed,
    createdAt: new Date(),
  };
}
