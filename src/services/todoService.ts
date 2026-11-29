import { prisma, isRecordNotFound } from '../db/prisma.js';
import type { Todo as SharedTodo, CreateTodoDto, UpdateTodoDto } from '@todo/types';
import type { Todo } from '@prisma/client';
import { NotFoundError } from '../errors/AppError.js';
import { ok, err, Result } from '../utils/result.js';

function toSharedTodo(todo: Todo): SharedTodo {
  return {
    ...todo,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}

export async function findAllTodos(): Promise<Result<SharedTodo[]>> {
  try {
    const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } });
    return ok(todos.map(toSharedTodo));
  } catch (e) {
    return err(e instanceof Error ? e : new Error(String(e)));
  }
}

export async function findTodoById(id: number): Promise<Result<SharedTodo, NotFoundError>> {
  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo) return err(new NotFoundError('Todo', id));
  return ok(toSharedTodo(todo));
}

export async function createTodo(dto: CreateTodoDto): Promise<Result<SharedTodo>> {
  try {
    const todo = await prisma.todo.create({ data: dto });
    return ok(toSharedTodo(todo));
  } catch (e) {
    return err(e instanceof Error ? e : new Error(String(e)));
  }
}

export async function updateTodo(
  id: number,
  dto: UpdateTodoDto
): Promise<Result<SharedTodo, NotFoundError>> {
  try {
    const todo = await prisma.todo.update({ where: { id }, data: dto });
    return ok(toSharedTodo(todo));
  } catch (e) {
    if (!isRecordNotFound(e)) throw e;
    return err(new NotFoundError('Todo', id));
  }
}

export async function deleteTodo(id: number): Promise<Result<void, NotFoundError>> {
  try {
    await prisma.todo.delete({ where: { id } });
    return ok(undefined);
  } catch (e) {
    if (!isRecordNotFound(e)) throw e;
    return err(new NotFoundError('Todo', id));
  }
}
