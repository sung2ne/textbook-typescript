import { expectTypeOf } from 'vitest';
import type { Todo, ApiResponse } from '@todo/types';
import { ok, err, type Result } from '../utils/result.js';

describe('타입 테스트', () => {
  it('ok()는 Result<T, never>를 반환한다', () => {
    expectTypeOf(ok(42)).toEqualTypeOf<Result<number, never>>();
  });

  it('err()는 Result<never, E>를 반환한다', () => {
    expectTypeOf(err(new Error('오류'))).toEqualTypeOf<Result<never, Error>>();
  });

  it('ApiResponse<Todo[]>의 data는 Todo 배열이다', () => {
    expectTypeOf<ApiResponse<Todo[]>>().toHaveProperty('data');
    expectTypeOf<ApiResponse<Todo[]>>().toMatchTypeOf<{ data: Todo[] }>();
  });

  it('Todo의 id는 number 타입이다', () => {
    expectTypeOf<Todo>().toHaveProperty('id').toBeNumber();
  });

  it('Todo의 completed는 boolean 타입이다', () => {
    expectTypeOf<Todo>().toHaveProperty('completed').toBeBoolean();
  });
});
