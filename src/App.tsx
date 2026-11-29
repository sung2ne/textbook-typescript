import { TodoProvider } from './context/TodoContext';
import TodoList from './components/TodoList';
import './App.css';

function AppContent() {
  return (
    <div className="app">
      <h1>할 일 앱</h1>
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
