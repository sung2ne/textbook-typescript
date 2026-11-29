import { Router, Request, Response } from 'express';
import type { Todo as SharedTodo, CreateTodoDto, UpdateTodoDto, ApiResponse } from '@todo/types';
import { prisma, isRecordNotFound } from '../db/prisma.js';
import type { Todo } from '@prisma/client';
import { validateBody, isCreateTodoDto, isUpdateTodoDto, validateId } from '../middleware/validate.js';

// Prisma Todo → SharedTodo 변환 함수
function toSharedTodo(todo: Todo): SharedTodo {
  return {
    ...todo,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}

const router = Router();

router.get('/', async (_req: Request, res: Response<ApiResponse<SharedTodo[]>>) => {
  const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ data: todos.map(toSharedTodo) });
});

router.get(
  '/:id',
  validateId,
  async (
    req: Request<{ id: string }>,
    res: Response<ApiResponse<SharedTodo> | { error: string }>
  ) => {
    const id = parseInt(req.params.id, 10);
    const todo = await prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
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
    res: Response<ApiResponse<SharedTodo> | { error: string }>
  ) => {
    const id = parseInt(req.params.id, 10);
    try {
      const todo = await prisma.todo.update({ where: { id }, data: req.body });
      res.json({ data: toSharedTodo(todo) });
    } catch (e) {
      if (!isRecordNotFound(e)) throw e;
      res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
    }
  }
);

router.delete('/:id', validateId, async (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id, 10);
  try {
    await prisma.todo.delete({ where: { id } });
    res.status(204).send();
  } catch (e) {
    if (!isRecordNotFound(e)) throw e;
    res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
  }
});

export default router;
