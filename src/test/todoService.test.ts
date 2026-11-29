import { findAllTodos, findTodoById, createTodo, updateTodo, deleteTodo } from '../services/todoService.js';
import { NotFoundError } from '../errors/AppError.js';

describe('todoService', () => {
  describe('createTodo', () => {
    it('새 할 일을 생성한다', async () => {
      const result = await createTodo({ title: '테스트 할 일' });

      expect(result.ok).toBe(true);
      if (!result.ok) return;

      expect(result.value.title).toBe('테스트 할 일');
      expect(result.value.completed).toBe(false);
      expect(result.value.id).toBeTypeOf('number');
    });
  });

  describe('findTodoById', () => {
    it('존재하는 id로 할 일을 조회한다', async () => {
      const created = await createTodo({ title: '조회 테스트' });
      if (!created.ok) throw new Error('생성 실패');

      const result = await findTodoById(created.value.id);

      expect(result.ok).toBe(true);
      if (!result.ok) return;

      expect(result.value.id).toBe(created.value.id);
      expect(result.value.title).toBe('조회 테스트');
    });

    it('존재하지 않는 id로 조회하면 NotFoundError를 반환한다', async () => {
      const result = await findTodoById(99999);

      expect(result.ok).toBe(false);
      if (result.ok) return;

      expect(result.error).toBeInstanceOf(NotFoundError);
      expect(result.error.statusCode).toBe(404);
    });
  });

  describe('updateTodo', () => {
    it('할 일 완료 상태를 변경한다', async () => {
      const created = await createTodo({ title: '수정 테스트' });
      if (!created.ok) throw new Error('생성 실패');

      const result = await updateTodo(created.value.id, { completed: true });

      expect(result.ok).toBe(true);
      if (!result.ok) return;

      expect(result.value.completed).toBe(true);
    });
  });

  describe('deleteTodo', () => {
    it('할 일을 삭제하면 다시 조회할 수 없다', async () => {
      const created = await createTodo({ title: '삭제 테스트' });
      if (!created.ok) throw new Error('생성 실패');

      const deleted = await deleteTodo(created.value.id);
      expect(deleted.ok).toBe(true);

      const found = await findTodoById(created.value.id);
      expect(found.ok).toBe(false);
    });
  });
});
