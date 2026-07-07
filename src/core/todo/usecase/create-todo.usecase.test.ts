import { makeTestTodoRepository } from '@/core/__tests__/utils/make-test-todo-repository';
import { createTodoUseCase } from './create-todo.usecase';
import { InvalidTodo, ValidTodo } from '../schema/todo.contract';

describe('createTodoUsecase (integration)', () => {
  beforeEach(async () => {
    const { deleteTodoNoWhere } = await makeTestTodoRepository();
    await deleteTodoNoWhere();
  });
  afterAll(async () => {
    const { deleteTodoNoWhere } = await makeTestTodoRepository();
    await deleteTodoNoWhere();
  });
  test('should return error if fail validation', async () => {
    const result = (await createTodoUseCase('')) as InvalidTodo;
    expect(result.success).toBe(false);
    expect(result.errors).toHaveLength(1);
  });

  test('should return a TODO if success validation', async () => {
    const result = (await createTodoUseCase(
      'Isso deve funcionar',
    )) as ValidTodo;
    expect(result.success).toBe(true);
    expect(result.todo).toStrictEqual({
      id: expect.any(String),
      description: 'Isso deve funcionar',
      createdAt: expect.any(String),
    });
  });

  test('should return error if fail repository', async () => {
    const description = 'Isso só deve funcionar uma vez';
    (await createTodoUseCase(description)) as ValidTodo;
    const result = (await createTodoUseCase(description)) as InvalidTodo;
    expect(result.success).toBe(false);
    expect(result.errors).toStrictEqual([
      'Já existe um TODO com o Id ou Descrição enviados',
    ]);
  });
});
