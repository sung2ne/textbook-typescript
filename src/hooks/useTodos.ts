import { useReducer, useEffect, type Dispatch } from 'react';
import type { Todo, TodoStatus, TodoAction } from '../types/todo';
import { todoReducer, initialState } from '../context/todoReducer';
import useLocalStorage from './useLocalStorage';

interface UseTodosReturn {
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

function useTodos(): UseTodosReturn {
  const [savedTodos, setSavedTodos] = useLocalStorage<Todo[]>('todos', []);

  const [state, dispatch] = useReducer(todoReducer, {
    ...initialState,
    todos: savedTodos,
  });

  // 상태가 바뀔 때마다 로컬 스토리지에 저장
  useEffect(() => {
    setSavedTodos(state.todos);
  }, [state.todos]);

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: state.todos.length,
    completed: state.todos.filter((t) => t.completed).length,
    active: state.todos.filter((t) => !t.completed).length,
  };

  return {
    todos: state.todos,
    filter: state.filter,
    filteredTodos,
    dispatch,
    stats,
  };
}

export default useTodos;
