import { useTodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

function TodoList() {
  const { state, dispatch } = useTodoContext();

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const handleToggle = (id: number) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const handleDelete = (id: number) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <p>할 일이 없습니다. 새로운 할 일을 추가해보세요.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
