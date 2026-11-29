import {
  createContext,
  useContext,
  type ReactNode,
  type Dispatch,
} from 'react';
import type { TodoAction, TodoStatus, Todo } from '../types/todo';
import useTodos from '../hooks/useTodos';

interface TodoContextValue {
  todos: Todo[];
  filter: TodoStatus;
  filteredTodos: Todo[];
  dispatch: Dispatch<TodoAction>;
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const todoData = useTodos();

  return (
    <TodoContext.Provider value={todoData}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext(): TodoContextValue {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodoContext는 TodoProvider 안에서만 사용할 수 있습니다.');
  }
  return context;
}
