import {
  insertTestTodos,
  makeTestTodoRepository,
} from '@/core/__tests__/utils/make-test-todo-repository';

describe('drizzleTodoRepository (integration)', () => {
  beforeEach(async () => {
    const { deleteTodoNoWhere } = await makeTestTodoRepository();
    await deleteTodoNoWhere();
  });
  afterAll(async () => {
    const { deleteTodoNoWhere } = await makeTestTodoRepository();
    await deleteTodoNoWhere();
  });

  describe('findaAll', () => {
    test('should return a empty array if table is clean', async () => {
      const { repository } = await makeTestTodoRepository();
      const todos = await repository.findAll();
      expect(todos).toStrictEqual([]);
      expect(todos).toHaveLength(0);
    });

    test('should return all TODOs in desc order', async () => {
      const { repository } = await makeTestTodoRepository();
      await insertTestTodos();
      const result = await repository.findAll();
      expect(result[0].createdAt).toBe('date 4');
      expect(result[1].createdAt).toBe('date 3');
      expect(result[2].createdAt).toBe('date 2');
      expect(result[3].createdAt).toBe('date 1');
      expect(result[4].createdAt).toBe('date 0');
    });
  });

  describe('create', () => {
    test('create one TODO if has valid datas', async () => {
      const { repository, todos } = await makeTestTodoRepository();
      const newTodo = await repository.create(todos[0]);
      expect(newTodo).toStrictEqual({
        success: true,
        todo: todos[0],
      });
    });

    test('fail if has a same description in the table', async () => {
      const { repository, todos } = await makeTestTodoRepository();
      await repository.create(todos[0]);
      const anotherTodo = {
        id: 'meu-novo-id',
        description: todos[0].description,
        createdAt: 'today',
      };
      const result = await repository.create(anotherTodo);
      expect(result).toStrictEqual({
        success: false,
        errors: ['Já existe um TODO com o Id ou Descrição enviados'],
      });
    });

    test('fail if has a same id in the table', async () => {
      const { repository, todos } = await makeTestTodoRepository();
      await repository.create(todos[0]);
      const anotherTodo = {
        id: todos[0].id,
        description: 'minha nova descricao',
        createdAt: 'today',
      };
      const result = await repository.create(anotherTodo);
      expect(result).toStrictEqual({
        success: false,
        errors: ['Já existe um TODO com o Id ou Descrição enviados'],
      });
    });
  });

  describe('delete', () => {
    test('remove one TODO if it exists', async () => {
      const { repository, todos } = await makeTestTodoRepository();
      await insertTestTodos();
      const result = await repository.remove(todos[0].id);
      expect(result).toStrictEqual({
        success: true,
        todo: todos[0],
      });
    });

    test('fail to remove if TODO not exists', async () => {
      const { repository, todos } = await makeTestTodoRepository();
      const result = await repository.remove(todos[0].id);
      expect(result).toStrictEqual({
        success: false,
        errors: ['TODO não existe'],
      });
    });
  });
});
