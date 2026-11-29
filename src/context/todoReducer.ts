import type { TodoState, TodoAction } from '../types/todo';

export const initialState: TodoState = {
  todos: [],
  filter: 'all',
};

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo = {
        id: Date.now(),
        text: action.payload.trim(),
        completed: false,
        createdAt: new Date(),
      };
      return { ...state, todos: [...state.todos, newTodo] };
    }

    case 'TOGGLE_TODO': {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
      return { ...state, todos: updatedTodos };
    }

    case 'DELETE_TODO': {
      const filteredTodos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
      return { ...state, todos: filteredTodos };
    }

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_TODOS':
      return { ...state, todos: action.payload };

    default: {
      const unhandled: never = action;
      throw new Error(`처리하지 않은 액션: ${JSON.stringify(unhandled)}`);
    }
  }
}
