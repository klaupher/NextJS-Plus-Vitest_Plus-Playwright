import { ValidTodo, InvalidTodo } from '@/core/todo/schema/todo.contract';
import * as createTodoUseCaseMod from '@/core/todo/usecase/create-todo.usecase';
import * as deleteTodoUseCaseMod from '@/core/todo/usecase/delete-todo.usecase';
import { revalidatePath } from 'next/cache';

export const makeTestTodoMocks = () => {
  const successResult = {
    success: true,
    todo: {
      id: 'id',
      description: 'description',
      createdAt: 'createdAt',
    },
  } as ValidTodo;
  const errorResult = {
    success: false,
    errors: ['any', 'error'],
  } as InvalidTodo;

  const createTodoUseCaseSpy = vi
    .spyOn(createTodoUseCaseMod, 'createTodoUseCase')
    .mockResolvedValue(successResult);

  const deleteTodoUseCaseSpy = vi
    .spyOn(deleteTodoUseCaseMod, 'deleteTodoUseCase')
    .mockResolvedValue(successResult);

  const revalidatePathMocked = vi.mocked(revalidatePath);
  return {
    successResult,
    errorResult,
    createTodoUseCaseSpy,
    deleteTodoUseCaseSpy,
    revalidatePathMocked,
  };
};
