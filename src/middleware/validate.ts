import { Request, Response, NextFunction } from 'express';
import type { CreateTodoDto, UpdateTodoDto } from '../types/todo.js';

type Validator<T> = (body: unknown) => body is T;

export function validateBody<T>(validator: Validator<T>) {
  return (req: { body: unknown }, res: Response, next: NextFunction): void => {
    if (!validator(req.body)) {
      res.status(400).json({
        error: 'VALIDATION_ERROR',
        message: '요청 본문이 올바르지 않습니다.',
      });
      return;
    }
    next();
  };
}

// CreateTodoDto 검증 함수
export function isCreateTodoDto(body: unknown): body is CreateTodoDto {
  return (
    typeof body === 'object' &&
    body !== null &&
    'title' in body &&
    typeof body.title === 'string' &&
    body.title !== ''
  );
}

// UpdateTodoDto 검증 함수: 필드는 모두 선택이지만, 있으면 타입이 맞아야 한다
export function isUpdateTodoDto(body: unknown): body is UpdateTodoDto {
  if (typeof body !== 'object' || body === null) return false;
  if (!Object.keys(body).every((key) => key === 'title' || key === 'completed')) return false;
  if ('title' in body && (typeof body.title !== 'string' || body.title === '')) return false;
  if ('completed' in body && typeof body.completed !== 'boolean') return false;
  return true;
}

// :id 경로 파라미터가 숫자인지 검증하는 미들웨어
export function validateId(req: Request<{ id: string }>, res: Response, next: NextFunction): void {
  if (!/^\d+$/.test(req.params.id)) {
    res.status(400).json({ error: 'VALIDATION_ERROR', message: 'id는 숫자여야 합니다.' });
    return;
  }
  next();
}
