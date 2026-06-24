import { sanitizeStr } from '@/utils/sanitize-str';
import { validateTodoDescription } from '../schema/validate-todo-description';
import { makeNewTodo } from './make-new-todo';
import { TodoPresenter } from '../schema/todo.contract';

export function makeValidatedTodo(description: string): TodoPresenter {
  const cleanDescription = sanitizeStr(description);
  const validatedDescription = validateTodoDescription(cleanDescription);

  if (validatedDescription.success) {
    return {
      success: true,
      todo: makeNewTodo(cleanDescription),
    };
  }
  return {
    success: false,
    errors: validatedDescription.errors,
  };
}
