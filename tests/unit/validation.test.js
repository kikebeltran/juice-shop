const { validateSearchTerm } = require('../../src/utils/validation');

describe('validateSearchTerm', () => {
  test('accepts valid term', () => {
    expect(validateSearchTerm('Phone Model-1')).toBe('Phone Model-1');
  });

  test('rejects term with illegal characters', () => {
    expect(() => validateSearchTerm("'; DROP TABLE users;--")).toThrow('Invalid search term');
  });

  test('rejects term exceeding length', () => {
    const longTerm = 'a'.repeat(101);
    expect(() => validateSearchTerm(longTerm)).toThrow('Invalid search term');
  });
});
