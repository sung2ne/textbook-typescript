import { TodoProvider } from './context/TodoContext';
import { useTodoContext } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import './App.css';

function AppContent() {
  const { fetchState } = useTodoContext();

  return (
    <div className="app">
      <h1>할 일 앱</h1>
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
