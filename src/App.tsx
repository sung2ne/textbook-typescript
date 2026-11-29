import { useState } from 'react';
import type { Todo } from './types/todo';
import TodoList from './components/TodoList';
import './App.css';

const initialTodos: Todo[] = [
  {
    id: 1,
    text: 'TypeScript 공부하기',
    completed: false,
    createdAt: new Date(),
  },
  {
    id: 2,
    text: 'React 컴포넌트 만들기',
    completed: true,
    createdAt: new Date(),
  },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <h1>할 일 앱</h1>
      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
