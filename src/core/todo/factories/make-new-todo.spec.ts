import { makeNewTodo } from './make-new-todo';

describe('MakeNewTodo (unit)', () => {
  describe('create', () => {
    test('should return a new TODO object', () => {
      // AAA --> Arrange, Act, Assert
      // Arrange --> Criar as coisas que eu preciso
      const expectedTodo = {
        id: expect.any(String),
        description: 'meu novo todo',
        createdAt: expect.any(String),
      };

      // Act
      const newTodo = makeNewTodo('meu novo todo');

      // Assert
      // toBe usa checagem com "===" --> usado para objeto primitivos
      // toEqual ou toStrictEqual --> usado para verificar o objeto.
      // Checando apenas a descrição
      expect(newTodo.description).toBe(expectedTodo.description);
      // chevando o objeto inteirov
      expect(newTodo).toStrictEqual(expectedTodo);
    });
  });
});
