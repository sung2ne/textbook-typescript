import { Router, Request, Response } from 'express';
import type { Todo, CreateTodoDto, UpdateTodoDto, TodoParams, ApiResponse } from '../types/todo.js';
import { validateBody, isCreateTodoDto, isUpdateTodoDto, validateId } from '../middleware/validate.js';

const router = Router();

let todos: Todo[] = [];
let nextId = 1;

router.get('/', (_req: Request, res: Response<ApiResponse<Todo[]>>) => {
  res.json({ data: todos });
});

router.get(
  '/:id',
  validateId,
  (req: Request<TodoParams>, res: Response<ApiResponse<Todo> | { error: string }>) => {
    const id = parseInt(req.params.id, 10);
    const todo = todos.find((t) => t.id === id);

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
  (req: Request<{}, ApiResponse<Todo>, CreateTodoDto>, res: Response<ApiResponse<Todo>>) => {
    const { title } = req.body;

    const todo: Todo = {
      id: nextId++,
      title,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    todos.push(todo);
    res.status(201).json({ data: todo, message: '할 일이 생성되었습니다.' });
  }
);

router.patch(
  '/:id',
  validateId,
  validateBody(isUpdateTodoDto),
  (
    req: Request<TodoParams, ApiResponse<Todo>, UpdateTodoDto>,
    res: Response<ApiResponse<Todo> | { error: string }>
  ) => {
    const id = parseInt(req.params.id, 10);
    const index = todos.findIndex((t) => t.id === id);

    if (index === -1) {
      res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
      return;
    }

    todos[index] = {
      ...todos[index],
      ...req.body,
      updatedAt: new Date(),
    };

    res.json({ data: todos[index] });
  }
);

router.delete('/:id', validateId, (req: Request<TodoParams>, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: `id ${id}인 할 일을 찾을 수 없습니다.` });
    return;
  }

  todos.splice(index, 1);
  res.status(204).send();
});

export default router;
