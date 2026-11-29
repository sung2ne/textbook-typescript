import { Router, Request, Response } from 'express';
import type { CreateTodoDto, UpdateTodoDto, TodoParams, ApiResponse } from '../types/todo.js';
import { prisma, isRecordNotFound } from '../db/prisma.js';
import type { Todo } from '@prisma/client';
import { validateBody, isCreateTodoDto, isUpdateTodoDto, validateId } from '../middleware/validate.js';

const router = Router();

router.get('/', async (_req: Request, res: Response<ApiResponse<Todo[]>>) => {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json({ data: todos });
});

router.get(
  '/:id',
  validateId,
  async (req: Request<TodoParams>, res: Response<ApiResponse<Todo> | { error: string }>) => {
    const id = parseInt(req.params.id, 10);
    const todo = await prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
      return;
    }

    res.json({ data: todo });
  }
);

router.post(
  '/',
  validateBody(isCreateTodoDto),
  async (req: Request<{}, ApiResponse<Todo>, CreateTodoDto>, res: Response<ApiResponse<Todo>>) => {
    const { title } = req.body;

    const todo = await prisma.todo.create({
      data: { title },
    });

    res.status(201).json({ data: todo, message: '할 일이 생성되었습니다.' });
  }
);

router.patch(
  '/:id',
  validateId,
  validateBody(isUpdateTodoDto),
  async (
    req: Request<TodoParams, ApiResponse<Todo>, UpdateTodoDto>,
    res: Response<ApiResponse<Todo> | { error: string }>
  ) => {
    const id = parseInt(req.params.id, 10);

    try {
      const todo = await prisma.todo.update({
        where: { id },
        data: req.body,
      });
      res.json({ data: todo });
    } catch (e) {
      if (!isRecordNotFound(e)) throw e;
      res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
    }
  }
);

router.delete('/:id', validateId, async (req: Request<TodoParams>, res: Response) => {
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
