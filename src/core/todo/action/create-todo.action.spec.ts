import { createTodoAction } from './create-todo.action';
import { makeTestTodoMocks } from '@/core/__tests__/utils/make-test-todo-mocks';

vi.mock('next/cache', () => {
  return {
    revalidatePath: vi.fn(),
  };
});

describe('createTodoAction (unit)', () => {
  test('should call createTodoUseCase with correct values', async () => {
    const { createTodoUseCaseSpy } = makeTestTodoMocks();
    const expectParamCall = 'Usercase should be called with this';
    await createTodoAction(expectParamCall);
    expect(createTodoUseCaseSpy).toHaveBeenCalledExactlyOnceWith(
      expectParamCall,
    );
  });
  test('should call revalidatePath if usecase return success', async () => {
    const { revalidatePathMocked } = makeTestTodoMocks();
    const description = 'Usecase should be called with this';
    await createTodoAction(description);

    expect(revalidatePathMocked).toHaveBeenCalledExactlyOnceWith('/');
  });

  test('should return the same usecase value after success', async () => {
    const { successResult } = makeTestTodoMocks();
    const description = 'Usercase should be called with this';
    const result = await createTodoAction(description);
    expect(result).toStrictEqual(successResult);
  });

  test('should return the same usecase value after errors', async () => {
    const { errorResult, createTodoUseCaseSpy } = makeTestTodoMocks();
    const description = 'Usercase should be called with this';
    createTodoUseCaseSpy.mockResolvedValue(errorResult);
    const result = await createTodoAction(description);
    expect(result).toStrictEqual(errorResult);
  });
});
