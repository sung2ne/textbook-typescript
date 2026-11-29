import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  type ReactNode,
  type Dispatch,
} from 'react';
import type { TodoState, TodoAction } from '../types/todo';
import type { AsyncState } from '../types/async';
import { todoReducer, initialState } from './todoReducer';
import { fetchTodos } from '../api/todos';
import { apiTodoToTodo } from '../types/todo';

interface TodoContextValue {
  state: TodoState;
  dispatch: Dispatch<TodoAction>;
  fetchState: AsyncState<void>;
}

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [fetchState, setFetchState] = useState<AsyncState<void>>({
    status: 'idle',
  });

  useEffect(() => {
    let cancelled = false;

    async function loadInitialTodos() {
      setFetchState({ status: 'loading' });
      try {
        const apiTodos = await fetchTodos(10);
        if (!cancelled) {
          const todos = apiTodos.map(apiTodoToTodo);
          dispatch({ type: 'SET_TODOS', payload: todos });
          setFetchState({ status: 'success', data: undefined });
        }
      } catch (err) {
        if (!cancelled) {
          const error = err instanceof Error ? err : new Error(String(err));
          setFetchState({ status: 'error', error });
        }
      }
    }

    loadInitialTodos();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <TodoContext.Provider value={{ state, dispatch, fetchState }}>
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
