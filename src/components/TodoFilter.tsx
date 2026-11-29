import type { MouseEvent } from 'react';
import type { TodoStatus } from '../types/todo';
import { useTodoContext } from '../context/TodoContext';

const FILTER_LABELS: Record<TodoStatus, string> = {
  all: '전체',
  active: '미완료',
  completed: '완료',
};

function TodoFilter() {
  const { filter: currentFilter, dispatch } = useTodoContext();

  const handleFilterClick = (
    e: MouseEvent<HTMLButtonElement>,
    filter: TodoStatus
  ) => {
    e.preventDefault();
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  return (
    <div className="todo-filter" role="group" aria-label="할 일 필터">
      {(Object.keys(FILTER_LABELS) as TodoStatus[]).map((filter) => (
        <button
          key={filter}
          className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
          onClick={(e) => handleFilterClick(e, filter)}
          aria-pressed={currentFilter === filter}
        >
          {FILTER_LABELS[filter]}
        </button>
      ))}
    </div>
  );
}

export default TodoFilter;
