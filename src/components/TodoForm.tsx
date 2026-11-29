import {
  useState,
  type FormEvent,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import { useTodoContext } from '../context/TodoContext';

function TodoForm() {
  const { dispatch } = useTodoContext();
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) setError(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setInputValue('');
      setError(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('할 일 내용을 입력해주세요.');
      return;
    }

    if (trimmed.length > 100) {
      setError('100자 이내로 입력해주세요.');
      return;
    }

    dispatch({ type: 'ADD_TODO', payload: trimmed });
    setInputValue('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="새로운 할 일을 입력하세요"
          aria-label="새로운 할 일"
          aria-invalid={error !== null}
          aria-describedby={error ? 'input-error' : undefined}
          className={error ? 'input-error' : ''}
        />
        <button type="submit">추가</button>
      </div>
      {error && (
        <p id="input-error" className="error-message" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TodoForm;
