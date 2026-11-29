import { Router, Request, Response, NextFunction } from 'express';
import type { Todo as SharedTodo, CreateTodoDto, UpdateTodoDto, ApiResponse } from '@todo/types';
import { prisma, isRecordNotFound } from '../db/prisma.js';
import type { Todo } from '@prisma/client';
import { validateBody, isCreateTodoDto, isUpdateTodoDto, validateId } from '../middleware/validate.js';
import { NotFoundError } from '../errors/AppError.js';

const router = Router();

function toSharedTodo(todo: Todo): SharedTodo {
  return {
    ...todo,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}

router.get('/', async (_req: Request, res: Response<ApiResponse<SharedTodo[]>>) => {
  const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ data: todos.map(toSharedTodo) });
});

router.get(
  '/:id',
  validateId,
  async (
    req: Request<{ id: string }>,
    res: Response<ApiResponse<SharedTodo>>,
    next: NextFunction
  ) => {
    const id = parseInt(req.params.id, 10);
    const todo = await prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      next(new NotFoundError('Todo', id));
      return;
    }

    res.json({ data: toSharedTodo(todo) });
  }
);

router.post(
  '/',
  validateBody(isCreateTodoDto),
  async (
    req: Request<{}, ApiResponse<SharedTodo>, CreateTodoDto>,
    res: Response<ApiResponse<SharedTodo>>
  ) => {
    const { title } = req.body;
    const todo = await prisma.todo.create({ data: { title } });
    res.status(201).json({ data: toSharedTodo(todo), message: '할 일이 생성되었습니다.' });
  }
);

router.patch(
  '/:id',
  validateId,
  validateBody(isUpdateTodoDto),
  async (
    req: Request<{ id: string }, ApiResponse<SharedTodo>, UpdateTodoDto>,
    res: Response<ApiResponse<SharedTodo>>,
    next: NextFunction
  ) => {
    const id = parseInt(req.params.id, 10);
    try {
      const todo = await prisma.todo.update({ where: { id }, data: req.body });
      res.json({ data: toSharedTodo(todo) });
    } catch (e) {
      if (!isRecordNotFound(e)) throw e;
      next(new NotFoundError('Todo', id));
    }
  }
);

router.delete(
  '/:id',
  validateId,
  async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const id = parseInt(req.params.id, 10);
    try {
      await prisma.todo.delete({ where: { id } });
      res.status(204).send();
    } catch (e) {
      if (!isRecordNotFound(e)) throw e;
      next(new NotFoundError('Todo', id));
    }
  }
);

export default router;
