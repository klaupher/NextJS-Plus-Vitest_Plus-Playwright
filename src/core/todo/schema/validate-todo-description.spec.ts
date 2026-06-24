import { validateTodoDescription } from './validate-todo-description';

describe('validateTodoDescription (unit)', () => {
  test('return erros if string has less 4 characters', () => {
    const description = 'abc';
    const result = validateTodoDescription(description);
    expect(result.errors).toStrictEqual([
      'A descrição deve conter mais de 3 caracteres',
    ]);
    expect(result.success).toBe(false);
  });
  test('return success if string has more 3 characters', () => {
    const description = 'abcd';
    const result = validateTodoDescription(description);
    expect(result.errors).toStrictEqual([]);
    expect(result.success).toBe(true);
  });
});
