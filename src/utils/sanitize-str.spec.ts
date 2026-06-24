import { sanitizeStr } from './sanitize-str';

describe('sanitize-Str (unit)', () => {
  test('return a empty strin where receive a falsy value', () => {
    //@ts-expect-error testando a função sem parâmetro
    expect(sanitizeStr()).toBe('');
  });
  test('return a string without spaces (trim)', () => {
    expect(sanitizeStr('    a    ')).toBe('a');
  });
  test('return a string normalize with NFC', () => {
    const original = 'e\u0301';
    const expected = 'é';
    expect(expected).toBe(sanitizeStr(original));
  });
});
