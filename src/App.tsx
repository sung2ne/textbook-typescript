import { useEffect } from 'react';
import { TodoProvider } from './context/TodoContext';
import { useTodoContext } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import useFetch from './hooks/useFetch';
import { fetchTodos } from './api/todos';
import { apiTodoToTodo } from './types/todo';
import './App.css';

function AppContent() {
  const { todos, dispatch, stats } = useTodoContext();

  const fetchState = useFetch(() => fetchTodos(10));

  useEffect(() => {
    // 저장된 목록이 비어 있을 때만 API 데이터로 채운다
    if (
      fetchState.status === 'success' &&
      fetchState.data.length > 0 &&
      todos.length === 0
    ) {
      const apiTodos = fetchState.data.map(apiTodoToTodo);
      dispatch({ type: 'SET_TODOS', payload: apiTodos });
    }
  }, [fetchState.status]);

  return (
    <div className="app">
      <h1>할 일 앱</h1>
      <p className="stats">
        전체 {stats.total}개 · 완료 {stats.completed}개 · 미완료 {stats.active}개
      </p>
      <TodoForm />
      <TodoFilter />
      {fetchState.status === 'loading' && (
        <p className="loading-message">할 일을 불러오는 중입니다...</p>
      )}
      {fetchState.status === 'error' && (
        <p className="error-message">
          데이터를 불러오지 못했습니다. {fetchState.error.message}
        </p>
      )}
      <TodoList />
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}

export default App;
